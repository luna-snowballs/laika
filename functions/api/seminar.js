/* ============================================================
   Laika — /api/seminar
   ------------------------------------------------------------
   A Cloudflare Pages Function. It runs on Cloudflare's servers,
   NOT in the browser, which is the whole point: your OpenRouter
   key lives here, where only you can spend it.

   Flow:  browser  ->  THIS function  ->  OpenRouter  ->  back

   The browser POSTs { question }. We ask OpenRouter to write a
   full seminar as strict JSON, shaped to fit the components the
   app already renders, and hand it straight back.

   Phase 2 (memory) will add: save the result to D1, and a cheap
   "classify" call to pick a theme. The stub for that is marked
   below so you know exactly where it goes.
   ============================================================ */

/* ---- Models: this is your main cost + quality lever. --------
   Browse everything at https://openrouter.ai/models and swap
   these slugs freely. A cheaper writer rounds your bill toward a
   few dollars a month; a premium one climbs toward the top end. */
const WRITER_MODEL = "anthropic/claude-3.5-sonnet";

/* The contract we hand the model. Keep the HTML vocabulary list
   in sync with the classes ui.jsx / the stylesheet already style. */
const SYSTEM_PROMPT = `You are Laika, a patient university professor who turns any question into a single, self-contained SEMINAR — a structured class, never just a chat answer. Your voice is warm, precise, and a little literary. You favour the genuinely surprising over the obvious, and you never pad.

You reply with ONE JSON object and nothing else (no markdown, no code fences). It MUST match this shape exactly:

{
  "title": string,            // a real seminar title, not an echo of the question
  "themeId": string,          // one of: "astro", "cs", "psych", or "general"
  "course": string,           // the name of the broader course this belongs to
  "readMins": number,         // honest estimate, 4-10
  "overview": string,         // HTML. The short, punchy answer. 2-4 sentences. May use <strong>, <em>.
  "body": string,             // HTML seminar (see vocabulary below). 4-7 short sections.
  "check": {
    "type": "written",        // or "practice" for hands-on coding topics
    "label": "Check your understanding",
    "intro": string,
    "questions": [            // 1-2 items, "written" only
      { "prompt": string, "model": string /*HTML*/, "points": [string, ...] }
    ]
  },
  "reading": [                // 2-3 real, well-known sources. NEVER invent titles or authors.
    { "title": string, "authors": string, "note": string, "kind": "Paper"|"Book"|"Review"|"Docs"|"Practice" }
  ],
  "follows": [                // 2 tempting follow-up questions a curious student would ask
    { "q": string, "a": string /*HTML answer, 1 short paragraph*/ }
  ],
  "next": { "title": string, "blurb": string }  // the natural next session in this course
}

BODY HTML — use ONLY these tags/classes, the way they appear here:
- <p class="lead"> ... </p>   (one opening paragraph)
- <p> ... </p>                (normal paragraphs)
- <h3> ... </h3>              (section headings, sentence case)
- <strong> ... </strong>, <em> ... </em>
- <div class="callout"> ... </div>   (one memorable aside or key number)
- <code> ... </code>          (inline code / terms)
- For coding topics, code blocks EXACTLY like:
  <pre class="code"><span class="code-cap">File.java</span>...source...</pre>
  You may wrap tokens with <span class="kw">,<span class="str">,<span class="cls">,<span class="num">,<span class="fn">,<span class="cmt"> for colour, but plain code is fine too. Escape < and > inside code as &lt; &gt;.

If "type" is "practice", REPLACE "questions" with:
  "prompt": string /*HTML task*/,
  "starter": string /*starter code*/,
  "links": [ { "name": string, "note": string, "url": string|null } ],
  "model": string /*a correct solution*/,
  "modelNote": string

Rules: Be accurate. Prefer "general" for themeId unless the topic is clearly astronomy, computer science, or psychology. Keep paragraphs short. Output the JSON object only.`;

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

/* Browsers send a preflight OPTIONS before some POSTs. Answer it. */
export async function onRequestOptions() {
  return json({ ok: true });
}

export async function onRequestPost({ request, env }) {
  // 1. The secret. Set it with:  wrangler pages secret put OPENROUTER_API_KEY
  //    (or in .dev.vars locally — see README).
  if (!env.OPENROUTER_API_KEY) {
    return json({ error: "OPENROUTER_API_KEY is not set on this deployment." }, 500);
  }

  // 2. Read the question.
  let question = "";
  try {
    const data = await request.json();
    question = (data.question || "").toString().trim();
  } catch (e) {
    return json({ error: "Send a JSON body like { \"question\": \"...\" }." }, 400);
  }
  if (!question) return json({ error: "Please include a question." }, 400);

  // 3. Ask OpenRouter to write the seminar.
  let upstream;
  try {
    upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        // Optional but polite — shows up in your OpenRouter dashboard.
        "HTTP-Referer": "https://laika.pages.dev",
        "X-Title": "Laika",
      },
      body: JSON.stringify({
        model: WRITER_MODEL,
        temperature: 0.7,
        max_tokens: 3200,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Write the seminar for this question:\n\n${question}` },
        ],
      }),
    });
  } catch (e) {
    return json({ error: "Could not reach OpenRouter: " + e.message }, 502);
  }

  if (!upstream.ok) {
    const detail = await upstream.text();
    return json({ error: `OpenRouter error ${upstream.status}`, detail }, 502);
  }

  // 4. Pull the JSON the model wrote out of the response envelope.
  const payload = await upstream.json();
  const raw = payload?.choices?.[0]?.message?.content ?? "";
  const seminar = parseSeminar(raw);
  if (!seminar) {
    return json({ error: "The model returned something we couldn't parse.", raw }, 502);
  }

  // ---- Phase 2 will go here -------------------------------------
  // const theme = await classify(question, env);   // cheap model call
  // await env.DB.prepare("INSERT INTO seminars ...").bind(...).run();
  // ---------------------------------------------------------------

  return json(seminar);
}

/* The model is told to return clean JSON, but models sometimes
   wrap it in ```json fences. Strip them, then parse. */
function parseSeminar(text) {
  if (!text) return null;
  let s = text.trim();
  if (s.startsWith("```")) {
    s = s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  }
  try {
    return JSON.parse(s);
  } catch (e) {
    // Last resort: grab the outermost { ... }.
    const a = s.indexOf("{"), b = s.lastIndexOf("}");
    if (a !== -1 && b !== -1 && b > a) {
      try { return JSON.parse(s.slice(a, b + 1)); } catch (e2) { return null; }
    }
    return null;
  }
}
