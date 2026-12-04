(function () {
  const S = window.SUBJECTS, C = window.CREATURES;
  const app = document.getElementById("app");
  const QUIZ_LEN = 15, BIG_PER = 7, BIG_LEN = 50;
  const STORE = "alamat-december-2026";

  // ---------- storage (best scores) ----------
  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(STORE, JSON.stringify(d)); } catch (e) {} }
  let best = load();

  // ---------- helpers ----------
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function starCount(score, total) { const p = score / total; return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0; }
  function stars(n) { return `<span class="stars">${[0, 1, 2].map(i => i < n ? "★" : '<span class="off">★</span>').join("")}</span>`; }
  const isFil = id => id === "filipino" || id === "ap";
  const cheers = { en: ["Awesome!", "You got it!", "Super!", "Ho ho ho, correct!", "Brilliant!"], fil: ["Magaling!", "Tama!", "Ang galing mo!", "Mahusay!", "Wow, tama!"] };
  const oops = { en: ["Almost! Let's learn it.", "Nice try!", "Oops! Here's the answer."], fil: ["Muntik na!", "Subukan muli sa susunod!", "Okay lang, matuto tayo!"] };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- decorations ----------
  (function decorate() {
    const snow = document.getElementById("snow");
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) for (let i = 0; i < 40; i++) {
      const f = document.createElement("span");
      f.className = "flake"; f.textContent = i % 3 ? "•" : "❄";
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = 8 + Math.random() * 14 + "px";
      f.style.animationDuration = 8 + Math.random() * 12 + "s";
      f.style.animationDelay = -Math.random() * 20 + "s";
      snow.appendChild(f);
    }
    const lights = document.querySelector(".lights");
    const cols = ["#ff4d4d", "#ffcf3a", "#3ddc84", "#4db8ff", "#ff7bd5"];
    for (let x = 12, i = 0; x < 2400; x += 38, i++) {
      const b = document.createElement("i");
      b.className = "bulb"; b.style.left = x + "px";
      b.style.background = b.style.color = cols[i % cols.length];
      b.style.animationDelay = (i % 5) * 0.3 + "s";
      lights.appendChild(b);
    }
  })();

  // ---------- speech ----------
  function speak(text, fil) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/___/g, "blank"));
    const voices = speechSynthesis.getVoices();
    const v = fil ? voices.find(v => /^(fil|tl)/i.test(v.lang)) : voices.find(v => /^en/i.test(v.lang));
    if (v) u.voice = v;
    u.lang = fil ? "fil-PH" : "en-US";
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }

  // ---------- screens ----------
  function home() {
    const parade = Object.keys(C).map(k => `<div class="mini" title="${esc(C[k].name)}">${C[k].svg}</div>`).join("");
    const cards = S.map(s => {
      const b = best[s.id];
      return `<button class="card" data-go="${s.id}" style="--tint:${s.color}22">
        <div class="art">${C[s.creature].svg}</div>
        <h3>${esc(s.name)}</h3>
        <div class="tag">${esc(s.tagline)}</div>
        <div class="meta"><span>${s.questions.length} questions</span>${stars(b ? b.stars : 0)}</div>
      </button>`;
    }).join("");
    const mb = best.big;
    app.innerHTML = `
      <section class="hero">
        <h1>Alamat's <span class="x">Christmas</span> Review Quest</h1>
        <p>Pick a subject. Alamat's creatures will quiz you! 🎄</p>
        <div class="parade">${parade}</div>
      </section>
      <div class="grid">
        ${cards}
        <button class="card special" data-go="big" style="--tint:#ffcf3a33">
          <div class="art mixart">${["sunny", "chomper", "boxbot"].map(k => C[k].svg).join("")}</div>
          <h3>The Big Test</h3>
          <div class="tag">${BIG_LEN} questions from every subject, only from his real quizzes and tests</div>
          <div class="meta"><span>All subjects</span>${stars(mb ? mb.stars : 0)}</div>
        </button>
      </div>
      <div class="row"><button class="btn ghost" data-go="tips">📝 Exam pointers</button> <button class="btn ghost" data-go="gallery">Meet the creatures</button></div>`;
    app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
      const g = b.dataset.go;
      if (g === "gallery") gallery(); else if (g === "tips") tips(); else start(g);
    });
    window.scrollTo(0, 0);
  }

  // How each doodle became a character: what we kept from the drawing, then how we colored it.
  const STORY = {
    chomper: ["Kept his two horns, little eyes and the giant round mouth full of zigzag teeth.", "Teal body, yellow horns, and a pink swirl inside the mouth."],
    boxbot: ["Kept the box head with angry eyes, the six arms and the long curly tail.", "Orange box, purple tail segments, and a screen for a face."],
    sunny: ["Kept the spiky rays, the slanted eyebrows and the sneaky grin.", "Bright yellow and orange, with rosy cheeks."],
    bigv: ["Kept the V-shaped head, the angry eyebrows, the huge flexing arms, the pecs and the worm on top.", "Green muscles, a six-pack of abs, and pink Wormy."],
    antenna: ["Kept the upside-down triangle head, the curly antenna, the pointy toothy mouth and the big fist.", "Red head, yellow body and a fist ready to punch out wrong answers."],
    fuzzball: ["Kept the tall top hat with its band and the big zigzag-fur body.", "Purple fur, a purple top hat and pink cheeks."],
    dino: ["Kept the long jaw, the rows of sharp teeth and the big dark eye.", "Blue scales, a striped belly and a toothbrush."]
  };

  function gallery() {
    const homeOf = k => S.filter(s => s.creature === k).map(s => s.name).join(", ");
    const steps = k => {
      const st = STORY[k] || ["", ""];
      return `<div class="steps">
        <figure class="s1"><div class="frame"><img src="art/${k}.jpg" alt="Alamat's pencil drawing of ${esc(C[k].name)}" loading="lazy"></div><figcaption><b>1. Alamat's drawing</b>Found in the margin of one of his tests.</figcaption></figure>
        <div class="arrow" aria-hidden="true">➜</div>
        <figure class="s2"><div class="frame">${C[k].svg}</div><figcaption><b>2. Trace the shapes</b>${esc(st[0])}</figcaption></figure>
        <div class="arrow" aria-hidden="true">➜</div>
        <figure class="s3"><div class="frame">${C[k].svg}</div><figcaption><b>3. Add color</b>${esc(st[1])}</figcaption></figure>
        <div class="arrow" aria-hidden="true">➜</div>
        <figure class="s4"><div class="frame">${C[k].svg}</div><figcaption><b>4. Christmas makeover</b>Christmas trimmings for December, like a Santa hat, holly or a garland.</figcaption></figure>
      </div>`;
    };
    app.innerHTML = `
      <h2 class="title-white">Alamat's Creature Crew</h2>
      <p class="sub-white">Every creature here started as one of Alamat's pencil doodles on his tests. Here's how each one came to life.</p>
      <div class="story">${Object.keys(C).map(k => `
        <article class="card storycard">
          <div class="storyhead">
            <div><h3>${esc(C[k].name)}</h3><div class="from">From ${esc(C[k].from)}.</div></div>
            <span class="guidetag">Guide for: ${esc(homeOf(k) || "everyone")}</span>
          </div>
          <div>${esc(C[k].bio)}</div>
          ${steps(k)}
        </article>`).join("")}
      </div>
      <div class="row"><button class="btn" id="back">Back to subjects</button></div>`;
    document.getElementById("back").onclick = home;
    window.scrollTo(0, 0);
  }

  // Teachers' review pointers (window.TIPS in data.js).
  function tips() {
    const T = window.TIPS || [];
    app.innerHTML = `
      <h2 class="title-white">Exam Pointers</h2>
      <p class="sub-white">What the teachers said to review for the second trimester exams.</p>
      <div class="story">${T.map(t => `
        <article class="card storycard tipcard">
          <h3>${esc(t.title)}</h3>
          <ul>${t.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
          ${t.spam ? `<div class="spam"><b>Tamang pagsulat ng pangungusap: SPAM</b>${t.spam.map(([l, x]) => `<div><span class="big">${l}</span> ${esc(x)}</div>`).join("")}</div>` : ""}
          ${t.note ? `<p class="tipnote">${esc(t.note)}</p>` : ""}
        </article>`).join("")}
      </div>
      <div class="row"><button class="btn" id="back">Back to subjects</button></div>`;
    document.getElementById("back").onclick = home;
    window.scrollTo(0, 0);
  }

  let quiz = null;

  function start(id) {
    let items, subj;
    if (id === "big") {
      subj = { id: "big", name: "The Big Test", creature: "chomper", color: "#ffcf3a" };
      // Only questions from his actual papers (r: 1): BIG_PER from each subject, topped up to BIG_LEN.
      const tag = s => q => ({ ...q, sid: s.id, sname: s.short || s.name });
      const picks = S.map(s => shuffle(s.questions.filter(q => q.r).map(tag(s))));
      items = picks.flatMap(p => p.slice(0, BIG_PER));
      items = items.concat(shuffle(picks.flatMap(p => p.slice(BIG_PER))).slice(0, Math.max(0, BIG_LEN - items.length)));
      items = shuffle(items);
    } else {
      subj = S.find(s => s.id === id);
      items = shuffle(subj.questions.map(q => ({ ...q, sid: subj.id }))).slice(0, QUIZ_LEN);
    }
    items = items.map(q => {
      const order = q.tf ? q.c.slice().sort((a, b) => (/^(true|tama)$/i.test(a) ? -1 : 1)) : shuffle(q.c);
      return { ...q, order, answer: q.c[0] };
    });
    quiz = { subj, items, i: 0, score: 0, wrong: [] };
    ask();
  }

  function guideKey(q) {
    const s = S.find(x => x.id === q.sid);
    return (quiz.subj.id === "big" ? s : quiz.subj).creature;
  }
  const guideFor = q => C[guideKey(q)];

  // Little particle bursts around the guide creature.
  function burst(el, ok) {
    const bits = ok ? ["★", "✦", "❄", "🎄", "★", "✨", "★", "🎁"] : ["💧", "?", "💧"];
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    bits.forEach((b, i) => {
      const p = document.createElement("span");
      p.className = "particle " + (ok ? "pgood" : "pbad");
      p.textContent = b;
      const a = ok ? (i / bits.length) * Math.PI * 2 : -Math.PI / 2 + (i - 1) * 0.7;
      const d = ok ? 70 + Math.random() * 30 : 50;
      p.style.setProperty("--dx", Math.cos(a) * d + "px");
      p.style.setProperty("--dy", Math.sin(a) * d + "px");
      p.style.animationDelay = (ok ? 0 : i * 0.15) + "s";
      el.appendChild(p);
      setTimeout(() => p.remove(), 1800);
    });
  }

  function ask() {
    const q = quiz.items[quiz.i], n = quiz.items.length;
    const g = guideFor(q), fil = isFil(q.sid);
    const subjColor = (S.find(s => s.id === q.sid) || {}).color || "#ffcf3a";
    const keys = ["A", "B", "C", "D"];
    app.innerHTML = `
      <div class="panel" style="--tint:${subjColor}33">
        <div class="qtop">
          <button class="back" id="quit">✕ Exit</button>
          <div class="progress"><i style="width:${(quiz.i / n) * 100}%"></i></div>
          <div class="count">${quiz.i + 1} / ${n}</div>
        </div>
        <div class="qbody">
          <div class="guide c-${guideKey(q)}" id="guide"><div class="gart">${g.svg}</div><div><div class="name">${esc(g.name)}</div>
            <div class="bubble" id="say">${quiz.subj.id === "big" ? esc(q.sname) + " question!" : (fil ? "Kaya mo 'yan!" : "You can do it!")}</div></div></div>
          <div>
            ${q.p ? `<div class="passage"><b>${fil ? "Basahin:" : "Read:"}</b> ${esc(q.p)}</div>` : ""}<div class="question">${esc(q.q)}</div>
            <button class="speak" id="speak">🔊 Read to me</button>
            <div class="choices ${q.tf ? "tfrow" : ""}" style="margin-top:12px">
              ${q.order.map((c, k) => `<button class="choice" data-c="${esc(c)}">${q.tf ? "" : `<span class="key">${keys[k]}</span>`}<span>${esc(c)}</span></button>`).join("")}
            </div>
            <div id="fb"></div>
          </div>
        </div>
      </div>`;
    document.getElementById("quit").onclick = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); home(); };
    document.getElementById("speak").onclick = () => speak((q.p ? q.p + " " : "") + q.q + ". " + q.order.join(", "), fil);
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => answer(b, q));
    window.scrollTo(0, 0);
  }

  function answer(btn, q) {
    const chosen = btn.dataset.c, ok = chosen === q.answer, fil = isFil(q.sid);
    app.querySelectorAll(".choice").forEach(b => {
      b.disabled = true;
      if (b.dataset.c === q.answer) b.classList.add("right");
    });
    if (!ok) btn.classList.add("wrong");
    if (ok) quiz.score++; else quiz.wrong.push(q);
    const guide = document.getElementById("guide");
    guide.classList.add(ok ? "happy" : "sad");
    burst(guide.querySelector(".gart"), ok);
    document.getElementById("say").textContent = pick(ok ? cheers[fil ? "fil" : "en"] : oops[fil ? "fil" : "en"]);
    const last = quiz.i === quiz.items.length - 1;
    document.getElementById("fb").innerHTML = `
      <div class="feedback ${ok ? "good" : "bad"}">
        <b>${ok ? "✓ Correct!" : "The answer is: " + esc(q.answer)}</b><br>${esc(q.why)}
      </div>
      <div class="next"><button class="btn ${ok ? "green" : "red"}" id="next">${last ? "See my stars ★" : "Next ➜"}</button></div>`;
    const nx = document.getElementById("next");
    nx.focus({ preventScroll: true });
    nx.onclick = () => { quiz.i++; if (last) results(); else ask(); };
  }

  function results() {
    const n = quiz.items.length, sc = quiz.score, st = starCount(sc, n), id = quiz.subj.id;
    const prev = best[id];
    if (!prev || sc / n > prev.score / prev.total) { best[id] = { score: sc, total: n, stars: st }; save(best); }
    const g = C[quiz.subj.creature];
    const msg = st === 3 ? "Perfect for Christmas! You're a star!" : st === 2 ? "Great job! Almost a full tree of stars!" : st === 1 ? "Good effort! Try again for more stars." : "Let's review and try again. You can do it!";
    app.innerHTML = `
      <div class="panel result">
        <div class="guide ${st >= 2 ? "happy" : ""} c-${quiz.subj.creature}" id="rguide"><div class="gart">${g.svg}</div></div>
        <h2>${esc(quiz.subj.name)}</h2>
        <div class="bigscore">${sc} / ${n}</div>
        ${stars(st)}
        <p style="font-size:1.15rem;font-weight:800">${msg}</p>
        ${id === "big" ? `<div class="breakdown">${S.map(s => {
          const all = quiz.items.filter(q => q.sid === s.id), miss = quiz.wrong.filter(q => q.sid === s.id).length;
          return all.length ? `<div><b>${esc(s.short || s.name)}</b> ${all.length - miss} / ${all.length}</div>` : "";
        }).join("")}</div>` : ""}
        <div class="row">
          <button class="btn red" id="again">Play again</button>
          <button class="btn ghost" id="home">All subjects</button>
        </div>
        ${quiz.wrong.length ? `<div class="review"><h3>Let's review these</h3>${quiz.wrong.map(q => `
          <div class="item"><div>${esc(q.q)}</div><div class="ans">✓ ${esc(q.answer)}</div><div>${esc(q.why)}</div></div>`).join("")}</div>` : ""}
      </div>`;
    if (st >= 2) burst(document.querySelector("#rguide .gart"), true);
    document.getElementById("again").onclick = () => start(id);
    document.getElementById("home").onclick = home;
    window.scrollTo(0, 0);
  }

  home();
})();
