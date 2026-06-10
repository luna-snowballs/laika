/* ============================================================
   Lyceum — data: themes + fully-written seminars
   Exported to window for ui.jsx
   ============================================================ */

const THEMES = [
  { id:'astro',   name:'Astronomy',        color:'var(--astro)',   tint:'var(--astro-tint)',   ink:'var(--astro-ink)',   hex:'#3D4EA8' },
  { id:'cs',      name:'Computer Science',  color:'var(--cs)',      tint:'var(--cs-tint)',      ink:'var(--cs-ink)',      hex:'#A4632A' },
  { id:'psych',   name:'Psychology',        color:'var(--psych)',   tint:'var(--psych-tint)',   ink:'var(--psych-ink)',   hex:'#9A4B5A' },
];

/* ---------- Seminar 1: Dark matter ---------- */
const SEM_ASTRO = {
  id:'darkmatter',
  themeId:'astro',
  secondary:[{name:'Physics'}],
  course:'The Invisible Universe',
  session:3,
  totalSessions:3,
  recall:'Last session we measured the Sun’s gravitational pull on the planets and found the books balanced — almost. Today we go looking for what’s missing, and discover the surprise is how little of it is here.',
  title:'How much dark matter is there in the solar system?',
  asked:'Asked 2 days ago',
  readMins:7,
  overview:'The honest answer is delightfully counter-intuitive: <strong>almost none</strong>. Dark matter dominates the galaxy, yet within the solar system it adds up to roughly the mass of a modest asteroid — far too little to nudge a single planet. That near-absence is not a failure of the theory. It is one of dark matter’s most important fingerprints.',
  body:`
    <p class="lead">Dark matter is everywhere and, locally, nowhere. To hold our galaxy together it must outweigh all the stars several times over — but smeared across a volume so vast that, down here among the planets, it thins to a whisper.</p>

    <h3>The number, and how to feel it</h3>
    <p>Near the Sun, astronomers measure the density of dark matter at about <strong>0.3–0.4 GeV per cubic centimetre</strong> — roughly <strong>one proton’s worth of mass in every few cubic centimetres of space</strong>. Hold up a sugar cube; the dark matter passing through it weighs less than a single atom.</p>
    <p>Now add it all up. Out to the orbit of Neptune — a sphere thirty times wider than Earth’s orbit — that faint density totals only about <strong>10¹⁷ kilograms</strong>. That sounds enormous until you weigh it against the Sun:</p>
    <div class="callout">The Sun is 2 × 10³⁰ kg. All the dark matter inside Neptune’s orbit is about 10¹⁷ kg — roughly one ten-trillionth of the Sun. It is the mass of a 60-kilometre asteroid, spread across the entire planetary system.</div>
    <p>Within Earth’s orbit the total falls to around a trillion kilograms — the mass of a small mountain, diffused through a volume you could never hope to feel.</p>

    <h3>Why it refuses to pile up</h3>
    <p>Ordinary matter is sociable. Gas clouds radiate away their heat, lose energy, and collapse — which is exactly how you get something as dense as a planet or a star. <strong>Dark matter cannot do this.</strong> It barely interacts with light or with itself, so it has no way to shed energy and settle down. It stays puffed up in a vast, slowly-orbiting <em>halo</em>.</p>
    <p>So the solar system is a tiny, dense knot of ordinary matter sitting inside an enormous, gentle fog of dark matter that simply passes through it — and through you — without ever clumping.</p>

    <div class="figure">__FIGURE__</div>

    <h3>How we know it’s really that little</h3>
    <p>This isn’t a guess. We track the planets with extraordinary precision — radar to Mercury, the orbits of Mars landers, decades of spacecraft telemetry. If a hidden reservoir of dark matter sat among the planets, it would tug on those orbits in ways we could measure.</p>
    <p>In 2013, Pitjev and Pitjeva did exactly this calculation, using planetary motions to set a ceiling on how much dark matter could be hiding inside Saturn’s orbit. Their limit sits comfortably <em>above</em> the smooth-halo prediction and well below anything that would disturb the planets — precisely the silence the theory predicts.</p>
    <p>And that is the quiet lesson of this seminar: sometimes a theory’s most convincing evidence is the thing it tells you <strong>not</strong> to find.</p>
  `,
  figure:'astro',
  check:{
    type:'written',
    label:'Check your understanding',
    intro:'Answer in your own words first — then reveal a model response and mark how you did. Writing it yourself is where the learning actually sticks.',
    questions:[
      { prompt:'Why does dark matter spread into a diffuse halo instead of collapsing into dense objects like planets and stars, the way ordinary matter does?',
        model:'<p>Ordinary matter — gas — can <strong>radiate away its energy as light</strong>. As it cools it loses the pressure holding it up, so gravity pulls it into ever-denser clumps: clouds, stars, planets. Dark matter has no such escape valve. It interacts so weakly that it <strong>cannot shed energy</strong> — it can’t cool. Keeping all its orbital motion, it stays puffed up in a vast halo and never collapses. The very property that makes it nearly impossible to detect is the one that keeps it from clumping here.</p>',
        points:['Ordinary gas radiates away energy and cools, so it can collapse','Dark matter interacts too weakly to shed energy — it can’t cool','With no way to cool, it keeps its motion and stays in a large halo','The same weak interaction explains both “hard to detect” and “won’t clump”'] },
      { prompt:'Roughly how much dark matter sits within Neptune’s orbit, and how does that compare to the Sun?',
        model:'<p>About <strong>10¹⁷ kilograms</strong> — the mass of a modest, ~60-km asteroid — spread through the entire planetary system. The Sun is <strong>2 × 10³⁰ kg</strong>, so the dark matter is roughly <strong>one ten-trillionth</strong> of the Sun’s mass. Far too little to tug measurably on any planet — which is exactly why planetary motions place such a tight ceiling on it.</p>',
        points:['~10¹⁷ kg within Neptune’s orbit — about a small asteroid','The Sun is 2 × 10³⁰ kg, so dark matter is ~10⁻¹³ of it','Negligible — too little to affect planetary orbits'] },
    ],
  },
  reading:[
    { title:'Constraints on dark matter in the solar system', authors:'N. P. Pitjev & E. V. Pitjeva (2013)', note:'The ephemeris bound — where the “almost none” number comes from.', kind:'Paper', verified:true },
    { title:'Particle Dark Matter: Evidence, Candidates and Constraints', authors:'Bertone, Hooper & Silk (2005)', note:'The standard tour of why we believe in it at all.', kind:'Review', verified:true },
    { title:'The Local Dark Matter Density', authors:'Read, J. I. (2014)', note:'How the 0.3–0.4 GeV/cm³ figure is actually measured.', kind:'Review', verified:true },
  ],
  follows:[
    { q:'So if there’s so little here, how do we even know it exists?',
      a:'<p>By weighing things that are far bigger than the solar system. Spiral galaxies spin so fast that, with only their visible stars and gas, they should fling themselves apart — the outskirts orbit just as quickly as the interior, which is impossible unless a great deal of unseen mass is holding them. That single graph, the <strong>galaxy rotation curve</strong>, is the observation that turned dark matter from a curiosity into a crisis. We can build the whole next seminar around it.</p>' },
    { q:'Is dark matter passing through me right now?',
      a:'<p>Constantly, and harmlessly. Billions of dark matter particles likely stream through your body every second at hundreds of kilometres per second. You feel nothing because they almost never touch ordinary atoms — which is also exactly why they are so maddeningly hard to detect. Entire experiments, buried in deep mines to hide from cosmic rays, wait years for even a handful of possible nudges.</p>' },
  ],
  next:{
    title:'Then what convinced us it exists at all?',
    blurb:'Galaxy rotation curves — the graph that broke astronomy and made the invisible undeniable.',
    session:4,
  }
};

/* ---------- Seminar 2: Java ---------- */
const SEM_JAVA = {
  id:'java',
  themeId:'cs',
  secondary:[],
  course:'Learning to Code',
  session:1,
  totalSessions:1,
  recall:null,
  title:'Beginning to code in Java',
  asked:'Asked just now',
  readMins:8,
  overview:'Java asks you to be a little formal up front — every line of code lives inside a <strong>class</strong> — but that formality is the whole point. It buys you a language that runs unchanged on almost any machine. We’ll write the smallest complete program, take it apart word by word, and end with you understanding every character of it.',
  body:`
    <p class="lead">Most languages let you scribble a line and run it. Java asks you to set a table first — declare a class, open a method — and only then write your line. It feels like ceremony. By the end of this session it will feel like structure.</p>

    <h3>The smallest complete program</h3>
    <p>Here is the traditional first program in nearly every language: make the computer say hello. In Java it looks like this.</p>
    <pre class="code"><span class="code-cap">Hello.java</span><span class="kw">public class</span> <span class="cls">Hello</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="cls">String</span>[] args) {
        <span class="cls">System</span>.out.<span class="fn">println</span>(<span class="str">"Hello, world!"</span>);
    }
}</pre>
    <p>Four lines of real work and a lot of scaffolding. Let’s name every part, because none of it is decoration.</p>

    <h3>Reading it word by word</h3>
    <p><code>public class Hello</code> — Java organises everything into <strong>classes</strong>, named containers for code. This file holds a class called <code>Hello</code>, and by rule the file must be named <code>Hello.java</code> to match. <code>public</code> simply means “other code is allowed to see this.”</p>
    <p><code>public static void main(String[] args)</code> — this is <strong>the front door</strong>. When you run a Java program, it looks for a method with exactly this signature and starts there. You will memorise it not by studying it but by typing it twenty times. Each word earns its place:</p>
    <div class="callout"><strong>static</strong> — can run without first building an object. <strong>void</strong> — hands nothing back when it finishes. <strong>String[] args</strong> — a slot for any words you pass in when launching the program.</div>
    <p><code>System.out.println(...)</code> — reach into the <code>System</code>, find its standard <code>out</code>put, and <code>println</code> (“print line”) the text. The words in quotes are a <strong>String</strong> — a piece of literal text.</p>

    <h3>Compile, then run</h3>
    <p>Java takes a detour that explains its famous promise, <em>“write once, run anywhere.”</em> You don’t run your source code directly. You first <strong>compile</strong> it into a portable intermediate form called <em>bytecode</em>, which a Java Virtual Machine then runs on whatever computer it’s installed on.</p>
    <pre class="code"><span class="code-cap">Terminal</span><span class="cmt"># 1. Compile Hello.java → Hello.class (bytecode)</span>
<span class="fn">javac</span> Hello.java

<span class="cmt"># 2. Hand the bytecode to the Java Virtual Machine</span>
<span class="fn">java</span> Hello

<span class="cmt"># → Hello, world!</span></pre>
    <p>Write it once on your laptop; the same <code>.class</code> file runs on a phone, a server, or a bank mainframe. That portability is why Java spread the way it did.</p>

    <h3>One step past hello</h3>
    <p>A program that only greets you is a dead end. The moment it gets interesting is when it <strong>remembers</strong> a value and <strong>repeats</strong> an action. Variables and loops:</p>
    <pre class="code"><span class="code-cap">Countdown.java</span><span class="kw">public class</span> <span class="cls">Countdown</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="cls">String</span>[] args) {
        <span class="kw">int</span> count = <span class="num">3</span>;                 <span class="cmt">// a whole-number variable</span>
        <span class="kw">while</span> (count &gt; <span class="num">0</span>) {
            <span class="cls">System</span>.out.<span class="fn">println</span>(count);
            count = count - <span class="num">1</span>;           <span class="cmt">// step toward the exit</span>
        }
        <span class="cls">System</span>.out.<span class="fn">println</span>(<span class="str">"Liftoff!"</span>);
    }
}</pre>
    <p><code>int count = 3</code> sets aside a labelled box holding a whole number. The <code>while</code> loop repeats its block <em>as long as</em> the test stays true, and each pass nudges <code>count</code> downward until the condition fails. Forget that last step and the loop runs forever — a rite of passage every programmer earns exactly once.</p>
    <p>That’s the whole grammar of beginning: <strong>store a value, test a condition, repeat, decide when to stop.</strong> Everything else in Java is built on top of these four moves.</p>
  `,
  figure:null,
  check:{
    type:'practice',
    label:'Practice this',
    intro:'Reading code isn’t the same as writing it. Here’s one small change to make yourself — get it running, then paste your version back to file it with this seminar.',
    prompt:'Take the countdown and flip it: make it count <strong>up</strong> from 1 to 5, printing each number on its own line, then print <strong>“Liftoff!”</strong> at the end.',
    starter:`public class CountUp {
    public static void main(String[] args) {
        // Your code here — count up from 1 to 5

    }
}`,
    links:[
      { name:'Replit — Java', note:'Instant browser editor, zero setup. Make a Java repl and paste.', url:'https://replit.com/languages/java10' },
      { name:'OnlineGDB', note:'Quick compile-and-run, right in the browser.', url:'https://www.onlinegdb.com/online_java_compiler' },
      { name:'Your own machine', note:'javac CountUp.java, then java CountUp — exactly like the seminar.', url:null },
    ],
    model:`public class CountUp {
    public static void main(String[] args) {
        int count = 1;
        while (count <= 5) {
            System.out.println(count);
            count = count + 1;
        }
        System.out.println("Liftoff!");
    }
}`,
    modelNote:'One correct version — a for-loop would work just as well.',
  },
  reading:[
    { title:'The Java™ Tutorials — “Getting Started”', authors:'Oracle', note:'The official, free, canonical walkthrough. Start at “Hello World!”', kind:'Docs', verified:true },
    { title:'Head First Java, 3rd Edition', authors:'Sierra, Bates & Gee (2022)', note:'The friendliest on-ramp in print — built for absolute beginners.', kind:'Book', verified:true },
    { title:'Exercism — Java Track', authors:'exercism.org', note:'Small problems with mentor feedback, once Hello World feels easy.', kind:'Practice', verified:true },
  ],
  follows:[
    { q:'Why does everything have to be inside a class? It feels heavy.',
      a:'<p>Because Java is built on the idea that a program is a community of <strong>objects</strong> — self-contained things that bundle data with the actions on that data — and a class is the blueprint for one. For Hello World it feels like overkill, and honestly it is. But the same rule that makes a one-line greeting verbose is what keeps a million-line banking system organised. The ceremony you’re paying for now is structure you’ll lean on later. That blueprint idea is exactly where the next session begins.</p>' },
    { q:'What’s the difference between Java and JavaScript?',
      a:'<p>Almost everything except four letters. The name was a marketing decision in the 1990s, and it has confused beginners ever since. <strong>Java</strong> is compiled to bytecode, strictly typed, and grew up running large back-end systems. <strong>JavaScript</strong> was born in the browser to make web pages interactive and is far looser about types. They look superficially similar because both borrowed C-style punctuation — but they are unrelated languages with different homes.</p>' },
  ],
  next:{
    title:'From values to objects: your first real class',
    blurb:'Stop putting everything in main(). Build a Dog that can bark — and meet the idea Java is actually organised around.',
    session:2,
  }
};

/* ---------- History (the self-organising memory) ---------- */
const HISTORY = [
  { id:'java',       themeId:'cs',    title:'Beginning to code in Java',                 meta:'Just now · Session 1',     active:true },
  { id:'darkmatter', themeId:'astro', title:'How much dark matter is in the solar system?', meta:'2 days ago · Session 3', active:true },
  { id:'h-encap',    themeId:'cs',    title:'What does “encapsulation” actually mean?',   meta:'5 days ago · Session 2',   active:false },
  { id:'h-rotation', themeId:'astro', title:'Why do galaxies spin too fast?',             meta:'1 week ago · Session 2',   active:false },
  { id:'h-shadow',   themeId:'psych', title:'Jung’s shadow: what are we hiding from ourselves?', meta:'1 week ago · Session 1', active:false },
  { id:'h-vars',     themeId:'cs',    title:'Variables, types, and where data lives',     meta:'1 week ago · Session 1',   active:false },
  { id:'h-archetype',themeId:'psych', title:'Where do archetypes come from?',             meta:'2 weeks ago · Session 2',  active:false },
];

const SEMINARS = { darkmatter:SEM_ASTRO, java:SEM_JAVA };

Object.assign(window, { THEMES, SEMINARS, SEM_ASTRO, SEM_JAVA, HISTORY });
