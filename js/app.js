/* 十二篇範文 — 應用邏輯 */
(function () {
  "use strict";

  const KEY = "dse12_v1";
  const DAY = 864e5;
  const BOX_DAYS = [0, 1, 2, 4, 7, 15];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = s => String(s == null ? "" : s).replace(/[\s，。、；：！？「」『』（）()《》〈〉.,;:!?"'·—…～\-]/g, "");
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const round1 = n => Math.round(n * 2) / 2;


  /* ---------- 由篇章自動生成「逐句語譯」練習 ---------- */
  (function buildTranslationBank() {
    if (window.__trBank) return;
    window.__trBank = true;
    function cleanGloss(g) {
      return String(g)
        .replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "")
        .replace(/……/g, "")
        .split(/[、，,；;／\/]/)
        .map(x => x.trim())
        .filter(x => x.length >= 2 && x.length <= 6);
    }
    const out = [];
    TEXTS.filter(t => t.done).forEach(t => {
      t.sentences.forEach(s => {
        const keys = [];
        (s.w || []).forEach(w => cleanGloss(w.g).forEach(k => { if (keys.indexOf(k) < 0) keys.push(k); }));
        if (keys.length < 2) return;
        out.push({
          id: "tr-" + s.id, text: t.id, type: "fill", marks: 3, tag: "句譯", gen: true,
          stem: "試語譯以下句子。",
          parts: [{
            label: "整句", ctx: s.zh, quote: "全句", src: t.short,
            ans: s.tr, keys: keys.slice(0, 5), need: 3
          }]
        });
      });
    });
    QUESTIONS.push.apply(QUESTIONS, out);
  })();


  /* ---------- 補充參考答案（示範作答） ---------- */
  (function addSamples() {
    const S = {
      "ly-s1": "君子以莊重自持，才有威嚴；有威嚴，所學才能牢固。所以修身與為學相輔相成，君子須內外並修。",
      "ly-s2": "養是供養父母的口體，犬馬同樣有人飼養；敬是發自內心的敬重，是人和禽獸之別。若只有供養而無敬，便與養犬馬無異，所以敬是孝的根本。",
      "ly-s3": "孔子說「無求生以害仁，有殺身以成仁」，孟子說「二者不可得兼，舍生而取義」。兩者都以仁義高於生命，在不可兼得時寧捨生命。",
      "sj-s1": "先寫竹喧、蓮動，再見浣女、漁舟，由聲及人，層次分明；聲音與動態並寫，畫面有聲；構成恬靜而有生氣的農家晚景。",
      "sj-s2": "「王孫自可留」反用《楚辭・招隱士》「山中兮不可以久留」之意。山中雨後明淨、生活恬淡，值得久居，寄託厭棄官場、決意歸隱之志。",
      "sj-s3": "王維寫山居清幽自適，寄託主動歸隱之志；柳宗元被貶永州，藉登西山寫「心凝形釋」的精神解脫。一主動、一被動，但都以景寫心。",
      "lg-s1": "先人「暴霜露，斬荊棘」才得尺寸之地，子孫卻「舉以予人，如棄草芥」。以創業之難對比割地之易，突顯割地不智，並令讀者感到有負先人。",
      "lg-s2": "借六國賂秦而亡的史事，諷諭北宋以歲幣求和、一味退讓的國策，警告為國者勿為積威所劫，否則又在六國之下。",
      "lg-s3": "總結全文，由論史轉向當世；直呼「為國者」，語氣由分析轉為感嘆與警告；點明借古諷今的寫作目的，收筆有力。",
      "lg-s4": "開門見山提出「弊在賂秦」的中心論點；以否定「兵不利、戰不善」排除常說，突出賂秦；下文分論齊燕趙及抱薪救火之喻均由此展開，使全文有主線、結構嚴密。"
    };
    QUESTIONS.forEach(q => { if (!q.sample && S[q.id]) q.sample = S[q.id]; });
  })();


  /* ---------- 由字詞自動生成「詞解」題 ---------- */
  (function buildWordBank() {
    if (window.__wBank) return;
    window.__wBank = true;
    function glossKeys(g) {
      const out = [];
      String(g).replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "")
        .split(/[、，,；;／\/]/).forEach(x => {
          let k = x.trim().replace(/……/g, "").replace(/^以/, "").replace(/為安$/, "安");
          if (k.length >= 1 && k.length <= 8) out.push(k);
        });
      return out;
    }
    const seen = {};
    let n = 0;
    TEXTS.filter(t => t.done).forEach(t => {
      t.sentences.forEach(s => {
        (s.w || []).forEach(w => {
          const key = t.id + ":" + w.w;
          if (seen[key]) return;
          seen[key] = 1;
          const keys = glossKeys(w.g);
          if (!keys.length) return;
          n++;
          QUESTIONS.push({
            id: "wd-" + t.id + "-" + n, text: t.id, type: "fill", marks: 1, tag: "字詞", gen: true,
            stem: "句中「" + w.w + "」是甚麼意思？",
            parts: [{ label: "詞解", ctx: s.zh, quote: w.w, src: t.short, ans: String(w.g), keys: keys, loose: true }]
          });
        });
      });
    });
  })();

  /* ---------- 狀態 ---------- */
  let state = load();
  let session = null;
  let drillFilter = { texts: [], tag: "all", count: 20, minutes: 0 };
  let cardFilter = { texts: [], count: 20 };
  let tick = null;
  let cardQueue = [];
  let cardIdx = 0;
  let cardOpen = false;

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        return Object.assign({ v: 1, words: {}, attempts: [], diagDone: false }, s);
      }
    } catch (e) {}
    return { v: 1, words: {}, attempts: [], diagDone: false, startedAt: Date.now() };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- 字詞 ---------- */
  function allWords() {
    const out = [];
    TEXTS.filter(t => t.done).forEach(t => {
      t.sentences.forEach(s => {
        (s.w || []).forEach(w => {
          out.push({ key: t.id + ":" + w.w, textId: t.id, text: t.short, w: w.w, g: w.g, ctx: s.zh });
        });
      });
    });
    return out;
  }
  function wordState(key) {
    if (!state.words[key]) state.words[key] = { box: 0, due: Date.now(), seen: 0, ok: 0 };
    return state.words[key];
  }
  function dueWords() {
    const now = Date.now();
    return allWords().filter(w => {
      const st = state.words[w.key];
      return !st || st.due <= now;
    });
  }
  function learnedCount() {
    return allWords().filter(w => (state.words[w.key] || {}).box > 0).length;
  }

  /* ---------- 統計 ---------- */
  function tagStats() {
    const out = {};
    TAGS.forEach(t => (out[t] = { got: 0, marks: 0, n: 0 }));
    state.attempts.forEach(a => {
      if (!out[a.tag]) out[a.tag] = { got: 0, marks: 0, n: 0 };
      out[a.tag].got += a.got; out[a.tag].marks += a.marks; out[a.tag].n++;
    });
    Object.keys(out).forEach(k => { out[k].pct = pct(out[k].got, out[k].marks); });
    return out;
  }
  function overall() {
    let g = 0, m = 0;
    state.attempts.forEach(a => { g += a.got; m += a.marks; });
    return { got: g, marks: m, pct: pct(g, m), n: state.attempts.length };
  }
  function recentAnswered(qid, hours) {
    const cut = Date.now() - hours * 36e5;
    return state.attempts.some(a => a.qid === qid && a.ts > cut);
  }

  /* ---------- 選題 ---------- */
  function pool() {
    const done = TEXTS.filter(t => t.done).map(t => t.id);
    return QUESTIONS.filter(q => !q.text || done.includes(q.text));
  }
  function pickQuestions(opts) {
    const o = Object.assign({ n: 6, tags: null, exclude: [], freshHours: 48 }, opts || {});
    let list = pool().filter(q => !o.tags || o.tags.includes(q.tag));
    list = list.filter(q => !o.exclude.includes(q.id));
    const fresh = list.filter(q => !recentAnswered(q.id, o.freshHours));
    const rest = list.filter(q => recentAnswered(q.id, o.freshHours));
    const out = shuffle(fresh).concat(shuffle(rest)).slice(0, o.n);
    return out.map(q => q.id);
  }
  function shuffle(a) {
    const x = a.slice();
    for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    return x;
  }
  function wrongQuestions() {
    const last = {};
    state.attempts.forEach(a => { last[a.qid] = a; });
    return Object.values(last)
      .filter(a => a.got < a.marks)
      .sort((a, b) => b.ts - a.ts)
      .map(a => QUESTIONS.find(q => q.id === a.qid))
      .filter(Boolean);
  }

  /* ---------- 今日計劃 ---------- */
  function todayPlan() {
    const ts = tagStats();
    const ranked = Object.entries(ts).sort((a, b) => a[1].pct - b[1].pct);
    const weak = ranked.filter(x => x[1].n > 0).slice(0, 2).map(x => x[0]);
    const weakTags = weak.length ? weak : ["字詞", "手法"];
    const due = dueWords();
    const recIds = pickQuestions({ tags: weakTags, n: 6 });
    const wrong = wrongQuestions().slice(0, 2).map(q => q.id);
    return { due, weakTags, recIds, wrong, ts };
  }


  /* ---------- 在句中標出要考的字詞 ---------- */
  function markWord(zh, word) {
    const t = String(zh || "");
    const w = String(word || "");
    if (!w || w === "全句") return esc(t);
    const i = t.indexOf(w);
    if (i < 0) return esc(t);
    return esc(t.slice(0, i)) + '<mark class="wmark">' + esc(w) + '</mark>' + esc(t.slice(i + w.length));
  }
  function quoteBlock(p) {
    const q = p.quote || "";
    if (!p.ctx) return q && q !== "全句" ? '<div class="qextra"><b>' + esc(q) + "</b></div>" : "";
    if (!q || q === "全句") return '<div class="qextra">' + esc(p.ctx) + "</div>";
    if (p.ctx.indexOf(q) >= 0) return '<div class="qextra">' + markWord(p.ctx, q) + "</div>";
    return '<div class="qextra"><b>' + esc(q) + '</b><div class="small muted mt8">' + esc(p.ctx) + "</div></div>";
  }

  /* ---------- 批改 ---------- */
  function markKeys(text, keys) {
    const t = norm(text);
    if (!t) return 0;
    return keys.filter(k => t.includes(norm(k))).length;
  }
  function gradeShort(q, text) {
    let got = 0;
    const pts = (q.points || []).map(p => {
      const hits = markKeys(text, p.keys);
      const hit = hits > 0;
      if (hit) got += p.m;
      return { p, hit };
    });
    return { got: Math.min(got, q.marks), pts };
  }
  function partMarks(q) {
    const n = (q.parts || []).length || 1;
    return q.marks / n;
  }
  function gradeFill(q, vals) {
    const pm = partMarks(q);
    let got = 0;
    const pts = (q.parts || []).map((p, i) => {
      const v = vals[i] || "";
      const hits = markKeys(v, p.keys);
      let sc = 0;
      if (p.loose) {
        const u = norm(v), g2 = norm(p.ans);
        const ok2 = u.length > 0 && (p.keys.map(norm).some(k => k && (u.includes(k) || (k.length >= 2 && k.includes(u)))) || (g2 && (u.includes(g2) || g2.includes(u))));
        sc = ok2 ? pm : 0;
      } else if (p.keys.length <= 2) sc = hits ? pm : 0;
      else {
        const need = p.need || Math.max(2, Math.ceil(p.keys.length * 0.6));
        sc = hits >= need ? pm : hits >= need - 1 ? round1(pm * 0.66) : hits >= 1 ? round1(pm * 0.33) : 0;
      }
      got += sc;
      return { p, hit: sc >= pm, sc, hits, v };
    });
    return { got: Math.min(got, q.marks), pts };
  }

  function record(q, got) {
    state.attempts.push({ qid: q.id, text: q.text, tag: q.tag, got: got, marks: q.marks, ts: Date.now() });
    if (state.attempts.length > 600) state.attempts = state.attempts.slice(-600);
    save();
  }

  /* ---------- 路由 ---------- */
  function go(hash) {
    if (location.hash === hash) { route(); return; }
    location.hash = hash;
  }
  function route() {
    if (!location.hash.includes("/play")) stopTimer();
    const h = location.hash.replace(/^#\/?/, "") || "home";
    const parts = h.split("/");
    const page = (parts[0] || "home").split("?")[0];
    $$("nav.tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === page || (page === "text" && a.dataset.tab === "texts") || (page === "method" && a.dataset.tab === "progress")));
    const app = $("#app");
    window.scrollTo(0, 0);
    if (page === "play") { renderPlay(app); enter(app); topstat(); return; }
    if (page === "q" && parts[1]) { startSession([parts[1]], "drill"); return; }
    if (page === "home") renderHome(app);
    else if (page === "texts") renderTexts(app);
    else if (page === "text") renderText(parts[1], app);
    else if (page === "drill") renderDrillSetup(app);
    else if (page === "cards") renderCards(app);
    else if (page === "progress") renderProgress(app);
    else if (page === "method") renderMethod(app);
    else app.innerHTML = '<div class="empty">找不到頁面。<br><a href="#/home">返回今日</a></div>';
    enter(app);
    topstat();
  }

  /* ---------- 進場動效 ---------- */
  function enter(el) {
    if (!el) return;
    const kids = Array.from(el.children);
    kids.slice(0, 10).forEach((c, i) => c.style.setProperty("--i", i));
    el.classList.remove("enter");
    void el.offsetWidth;
    el.classList.add("enter");
  }
  function haptic(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch (e) {} }
  function notifyAndroid(theme) {
    try { if (window.AndroidApp && AndroidApp.setTheme) AndroidApp.setTheme(theme); } catch (e) {}
  }
  function topstat() {
    const o = overall();
    const el = $("#topstat");
    if (!o.n) { el.innerHTML = "尚未開始"; return; }
    el.innerHTML = '已答 <b>' + o.n + '</b> 題<br>平均 <b>' + o.pct + '%</b>';
  }

  /* ---------- 首頁 ---------- */
  function renderHome(app) {
    const plan = todayPlan();
    const o = overall();
    const ready = TEXTS.filter(t => t.done).length;

    if (!state.diagDone) {
      app.innerHTML = `
        <div class="today-hero">
          <div class="eyebrow">先做一次診斷</div>
          <h1>用 8 分鐘，找出你真正弱在哪裡</h1>
          <p class="sub">十道題，平均分佈於字詞、句譯、內容、手法、比較五類。做完會告訴你：你的分數流失在哪些題型，之後每日只練最弱的一環。</p>
          <div class="mt16"><button class="btn primary block" onclick="App.startDiag()">開始診斷（10 題・約 8 分鐘）</button></div>
          <p class="small muted mt8">不需要登入；進度只存在這部裝置。</p>
        </div>
        <div class="card">
          <div class="card-h"><b>平台現在有甚麼</b><span>${ready} / 16 篇</span></div>
          <p class="small muted">三篇完整內容：${TEXTS.filter(t => t.done).map(t => esc(t.title)).join("、")}。其餘篇章陸續加入，題庫與引擎已就緒。</p>
          <div class="pill-row">${TAGS.map(t => '<span class="chip">' + t + '</span>').join("")}</div>
        </div>
        <div class="card">
          <div class="card-h"><b>手機 App</b><span>Android</span></div>
          <p class="small muted">安裝後全螢幕使用、可離線。iPhone 或 iPad 用 Safari 的「加到主畫面」即可。</p>
          <div class="mt12"><a class="btn sm primary" href="shier-pian.apk" download>下載 APK（1.3.0）</a></div>
        </div>`;
      return;
    }

    const dueN = plan.due.length;
    const recN = plan.recIds.length;
    const wrongN = plan.wrong.length;
    app.innerHTML = `
      <div class="today-hero">
        <div class="eyebrow">今日 15 分鐘</div>
        <h1>${dayGreeting()}</h1>
        <p class="sub">${o.n ? `累計作答 ${o.n} 題，平均得分率 ${o.pct}%。` : ""} 今日三段：先回收記憶，再攻最弱題型，最後只重寫漏掉的得分點。</p>
        <div class="meter"><div class="bar" style="flex:1"><i style="width:${Math.min(100, Math.round(planProgress() * 100))}%"></i></div><span>${Math.round(planProgress() * 100)}%</span></div>
      </div>

      <div class="card">
        <div class="steps">
          <div class="step">
            <div class="no"></div>
            <div class="body">
              <b>記憶回收</b>
              <p>${dueN ? dueN + " 張字詞卡到期，翻卡自測，忘記的明日再出。" : "今日沒有到期字詞卡。"}</p>
              <div class="mini">間隔重複：0・1・2・4・7・15 日</div>
            </div>
            <div class="go"><button class="btn sm ${dueN ? "primary" : ""}" onclick="App.gotoCards()">${dueN ? "開始" : "看看"}</button></div>
          </div>
          <div class="step">
            <div class="no"></div>
            <div class="body">
              <b>弱點練習</b>
              <p>${recN} 題，集中在 <b>${plan.weakTags.join("、")}</b>${recN ? "" : "（題目不足）"}。</p>
              <div class="mini">${weakLine(plan.ts, plan.weakTags)}</div>
            </div>
            <div class="go"><button class="btn sm ${recN ? "primary" : ""}" onclick="App.startRec()">開始</button></div>
          </div>
          <div class="step">
            <div class="no"></div>
            <div class="body">
              <b>錯誤重寫</b>
              <p>${wrongN ? "重做 " + wrongN + " 題之前失分的題目，只補寫漏掉的得分點。" : "暫時沒有需要重寫的題目。"}</p>
              <div class="mini">同一個概念反覆錯，才值得重做</div>
            </div>
            <div class="go"><button class="btn sm" ${wrongN ? "" : "disabled"} onclick="App.startWrong()">重寫</button></div>
          </div>
        </div>
      </div>

      <div class="card flat">
        <div class="card-h"><b>為甚麼是這個次序</b><span>方法</span></div>
        <p class="small muted">先回憶再看答案，記憶才留得住；只練最弱的題型，同一小時的回報最高；錯題只補得分點，不整題重抄。按「進度 → 學習路線」看完整說明。</p>
        <div class="mt12"><a class="btn sm" href="#/method">看學習路線 →</a></div>
      </div>

      <div class="card flat">
        <div class="card-h"><b>2025 年真題</b><span>8 題</span></div>
        <p class="small muted">2025 年甲部考《論仁、論孝、論君子》《山居秋暝》《六國論》，全部已收入題庫，附考評報告的平均得分與常見失分。</p>
        <div class="mt12"><a class="btn sm" href="#/drill?y=2025">做 2025 真題（8 題）→</a></div>
      </div>

      <div class="card">
        <div class="card-h"><b>手機 App</b><span>Android</span></div>
        <p class="small muted">安裝後全螢幕使用、可離線。iPhone 或 iPad 請用 Safari 的「加到主畫面」，一樣可以全螢幕。</p>
        <div class="mt12" style="display:flex;gap:8px;flex-wrap:wrap">
          <a class="btn sm primary" href="shier-pian.apk" download>下載 APK（1.3.0）</a>
        </div>
      </div>`;
  }
  function dayGreeting() {
    const h = new Date().getHours();
    if (h < 12) return "早上好，先做 15 分鐘。";
    if (h < 18) return "下午好，先做 15 分鐘。";
    return "今晚做 15 分鐘就夠。";
  }
  function planProgress() {
    const today = new Date().setHours(0, 0, 0, 0);
    const todayN = state.attempts.filter(a => a.ts >= today).length;
    return Math.min(1, todayN / 8);
  }
  function weakLine(ts, tags) {
    return tags.map(t => t + " " + (ts[t] ? ts[t].pct : 0) + "%").join("・") + "（得分率）";
  }

  /* ---------- 篇章 ---------- */
  function renderTexts(app) {
    const rows = TEXTS.map(t => `
      <div class="textrow ${t.done ? "" : "soon"}" ${t.done ? `onclick="App.goto('#/text/${t.id}')"` : ""}>
        <div class="t">
          <b>${t.done ? '<span class="dot"></span>' : ""}${esc(t.title)}</b>
          <span>${esc(t.author)}・${esc(t.genre)}${t.done ? "" : "・內容製作中"}</span>
        </div>
        <div class="r">${t.done ? (t.sentences.length + " 句<br>" + questionsFor(t.id).length + " 題") : "—"}</div>
      </div>`).join("");
    app.innerHTML = `
      <div class="eyebrow">16 篇</div>
      <h1>篇章精讀</h1>
      <p class="lead mt8">點入篇章可逐句對照語譯、查字詞、看結構與手法。三篇已完成，其餘依次加入。</p>
      <div class="mt24">${rows}</div>
      <p class="footer-note">「十二篇」指 12 組指定篇章，其中詩三首、詞三首各計三篇，合共 16 篇。</p>`;
  }

  function renderText(id, app) {
    const t = getText(id);
    if (!t || !t.done) {
      app.innerHTML = `<div class="empty">此篇章內容製作中。<br><a href="#/texts">返回篇章</a></div>`;
      return;
    }
    app.innerHTML = `
      <div class="eyebrow">${esc(t.genre)}・${esc(t.era)}</div>
      <h1>${esc(t.title)}</h1>
      <p class="small muted mt8">${esc(t.author)}　${esc(t.book)}</p>
      <div class="pill-row">
        ${t.years.map(y => '<span class="chip acc">' + y + " 年考過</span>").join("")}
        <span class="chip">${questionsFor(t.id).length} 題</span>
      </div>

      <div class="card">
        <div class="card-h"><b>主旨</b></div>
        <p class="lead">${esc(t.summary)}</p>
      </div>

      <div class="card">
        <div class="card-h"><b>常考方向</b></div>
        <p class="lead">${esc(t.exam)}</p>
      </div>

      <div class="mt16" style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn primary" onclick="App.startText('${t.id}')">做這一篇的題目（${questionsFor(t.id).length} 題）</button>
        <button class="btn" onclick="App.toggleAll()">顯示／隱藏全部語譯</button>
      </div>

      <div class="hr"></div>
      <h2>原文與語譯</h2>
      <p class="small muted">點任何一句展開語譯；點字詞看解釋。</p>
      <div class="card mt12" id="sentlist">
        ${t.sentences.map(s => sentHTML(t, s)).join("")}
      </div>

      <div class="hr"></div>
      <h2>結構</h2>
      <div class="card">
        <table class="simple"><tbody>
        ${t.structure.map(x => `<tr><th style="width:96px">${esc(x.part)}</th><td>${esc(x.gist)}</td></tr>`).join("")}
        </tbody></table>
      </div>

      <h2 class="mt24">寫作手法</h2>
      ${t.techniques.map(x => `
        <div class="card">
          <div class="card-h"><b>${esc(x.name)}</b></div>
          <p class="qextra" style="margin-bottom:8px">${esc(x.ex)}</p>
          <p class="small muted">作用：${esc(x.effect)}</p>
        </div>`).join("")}

      <div class="card flat">
        <div class="card-h"><b>背景</b></div>
        <p class="small muted">${esc(t.background)}</p>
      </div>
      <p class="footer-note">資料來源：教育局指定文言經典學習材料原文；語譯按句意編寫。</p>`;
  }
  function sentHTML(t, s) {
    return `<div class="sent" onclick="App.toggleSent(this)">
      <div class="zh">${esc(s.zh)}</div>
      <div class="src">${esc(s.src || "")}</div>
      <div class="tr">${esc(s.tr)}${s.n ? '<span class="note">注意：' + esc(s.n) + "</span>" : ""}</div>
      ${(s.w || []).length ? `<div class="words">${s.w.map(w => `<span class="word" onclick="App.toggleWord(event,this)"><b>${esc(w.w)}</b><span>：${esc(w.g)}</span></span>`).join("")}</div>` : ""}
    </div>`;
  }

  /* ---------- 練習 ---------- */
  function renderDrillSetup(app) {
    const y2025 = location.hash.includes("y=2025");
    const sel = drillFilter.texts;
    const list = y2025 ? pool().filter(q => q.year === 2025) : pool().filter(q => {
      if (sel.length && (!q.text || sel.indexOf(q.text) < 0)) return false;
      if (drillFilter.tag !== "all" && q.tag !== drillFilter.tag) return false;
      return true;
    });
    const n = drillFilter.count > 0 ? Math.min(drillFilter.count, list.length) : list.length;
    const mins = drillFilter.minutes;
    const timeLabel = mins ? mins + " 分鐘" : "不限時";
    app.innerHTML = `
      <div class="eyebrow">題庫</div>
      <h1>${y2025 ? "2025 年真題" : "練習"}</h1>
      <p class="lead mt8">${y2025 ? "2025 年卷一甲部八題，按考評報告重建。" : "篇章可多選；題數與時間自己定。"}</p>

      ${y2025 ? "" : `
      <div class="card mt16">
        <div class="card-h"><b>篇章</b><span>${sel.length ? "已選 " + sel.length + " 篇" : "全部"}</span></div>
        <div class="chips" id="ftext">
          <span class="chip ${sel.length === 0 ? "on" : ""}" data-v="all">全部</span>
          ${TEXTS.filter(t => t.done).map(t => `<span class="chip ${sel.indexOf(t.id) >= 0 ? "on" : ""}" data-v="${t.id}">${esc(t.short)}</span>`).join("")}
        </div>
        <p class="small muted mt8">可選多篇；再按一次取消。</p>
        <div class="card-h mt16"><b>題型</b></div>
        <div class="chips" id="ftag">
          <span class="chip ${drillFilter.tag === "all" ? "on" : ""}" data-v="all">全部</span>
          ${TAGS.map(g => `<span class="chip ${drillFilter.tag === g ? "on" : ""}" data-v="${g}">${g}</span>`).join("")}
        </div>
      </div>`}

      <div class="card">
        <div class="card-h"><b>題數</b><span>${list.length} 題可選</span></div>
        <div class="chips" id="fcount">
          ${[10, 20, 30, 0].map(v => `<span class="chip ${drillFilter.count === v ? "on" : ""}" data-v="${v}">${v ? v + " 題" : "全部"}</span>`).join("")}
        </div>
        <div class="card-h mt16"><b>限時</b></div>
        <div class="chips" id="fmin">
          ${[0, 10, 20, 30, 45].map(v => `<span class="chip ${mins === v ? "on" : ""}" data-v="${v}">${v ? v + " 分鐘" : "不限時"}</span>`).join("")}
        </div>
        <div class="row mt12" style="gap:8px;align-items:center">
          <span class="small muted">自訂</span>
          <input class="fill" id="fminCustom" type="number" inputmode="numeric" min="1" max="240"
            value="${mins && [0, 10, 20, 30, 45].indexOf(mins) < 0 ? mins : ""}" placeholder="分鐘" style="width:92px">
          <span class="small muted">分鐘（留空＝不限時）</span>
        </div>
      </div>

      <div class="card">
        <div class="card-h"><b>開始</b><span>${n} 題・${timeLabel}</span></div>
        <p class="small muted">選擇題與判斷題即時對答案；問答題按得分點逐點對照。</p>
        <div class="mt16"><button class="btn primary block" ${list.length ? "" : "disabled"} onclick="App.startList()">開始（${n} 題・${timeLabel}）</button></div>
      </div>`;

    if (!y2025) {
      $$("#ftext .chip").forEach(c => c.onclick = () => {
        const v = c.dataset.v;
        if (v === "all") drillFilter.texts = [];
        else {
          const i = drillFilter.texts.indexOf(v);
          if (i >= 0) drillFilter.texts.splice(i, 1); else drillFilter.texts.push(v);
        }
        renderDrillSetup(app);
      });
      $$("#ftag .chip").forEach(c => c.onclick = () => { drillFilter.tag = c.dataset.v; renderDrillSetup(app); });
    }
    $$("#fcount .chip").forEach(c => c.onclick = () => { drillFilter.count = Number(c.dataset.v); renderDrillSetup(app); });
    $$("#fmin .chip").forEach(c => c.onclick = () => { drillFilter.minutes = Number(c.dataset.v); renderDrillSetup(app); });
    const ci = $("#fminCustom");
    if (ci) ci.onchange = () => {
      let v = parseInt(ci.value, 10);
      if (isNaN(v) || v <= 0) v = 0;
      if (v > 240) v = 240;
      drillFilter.minutes = v;
      renderDrillSetup(app);
    };
  }

  function startSession(qids, kind, minutes) {
    if (!qids.length) return;
    qids.forEach(id => { const q = QUESTIONS.find(x => x.id === id); if (q) delete q._done; });
    session = { qids: qids, i: 0, results: {}, kind: kind || "drill", limit: (minutes || 0) * 60, start: Date.now() };
    go("#/play");
  }
  function fmtTime(sec) {
    if (sec < 0) sec = 0;
    const m = Math.floor(sec / 60), ss = sec % 60;
    return m + ":" + String(ss).padStart(2, "0");
  }
  function stopTimer() { if (tick) { clearInterval(tick); tick = null; } }
  function startTimer() {
    stopTimer();
    if (!session || !session.limit) return;
    const upd = () => {
      const left = session.limit - Math.floor((Date.now() - session.start) / 1000);
      const el = $("#timer");
      if (el) el.textContent = fmtTime(left);
      if (left <= 0) {
        stopTimer();
        session.i = session.qids.length;
        session.timeUp = true;
        renderSummary($("#app"));
      }
    };
    upd();
    tick = setInterval(upd, 1000);
  }

  function renderPlay(app) {
    if (!session) { go("#/drill"); return; }
    if (session.i >= session.qids.length) { renderSummary(app); return; }
    const q = QUESTIONS.find(x => x.id === session.qids[session.i]);
    if (!q) { session.i++; renderPlay(app); return; }
    app.innerHTML = `
      <div class="qmeta">
        <a href="#/home" class="muted">← 離開</a>
        <span>第 ${session.i + 1} / ${session.qids.length} 題</span>
        <span class="mk">${q.marks} 分</span>
        ${session.limit ? '<span class="chip" id="timer">' + fmtTime(session.limit) + "</span>" : ""}
      </div>
      <div class="card">
        <div class="qmeta"><span>${tagName(q.tag)}</span>${q.year ? '<span class="chip acc" style="margin-left:auto">' + q.year + " DSE</span>" : ""}</div>
        <div class="qstem">${esc(q.stem)}</div>
        ${q.extra ? '<div class="qextra">' + q.extra.map(x => "<div>" + esc(x) + "</div>").join("") + "</div>" : ""}
        ${qBody(q)}
        <div id="qres"></div>
        <div class="mt16" id="qfoot"></div>
      </div>`;
    bindQ(q);
    startTimer();
  }

  function qBody(q) {
    if (q.type === "mc") {
      return '<div id="opts">' + q.options.map((o, i) =>
        `<button class="opt" data-i="${i}" onclick="App.answerMC(${i})"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("") + "</div>";
    }
    if (q.type === "tf") {
      return `<div id="opts">
        <button class="opt" data-i="1" onclick="App.answerTF(true)"><span class="k">○</span><span>正確</span></button>
        <button class="opt" data-i="0" onclick="App.answerTF(false)"><span class="k">✕</span><span>錯誤</span></button>
      </div>`;
    }
    if (q.type === "fill") {
      return (q.parts || []).map((p, i) => `
        <div class="mt12">
          <div class="small muted">${esc(p.label)}　${p.ctx ? esc(p.ctx) : ""} ${p.src ? '<span style="opacity:.7">' + esc(p.src) + "</span>" : ""}</div>
          ${quoteBlock(p)}
          <input class="fill" id="f${i}" placeholder="你的答案">
          <div class="small muted mt8" id="fr${i}"></div>
        </div>`).join("") + '<div class="mt16"><button class="btn primary" onclick="App.submitFill()">批改</button></div><div id="fillres"></div>';
    }
    return `<textarea class="answer" id="ans" placeholder="先寫要點，再引原文，最後說明效果。"></textarea>
      <div class="mt12"><button class="btn primary" onclick="App.submitShort()">批改</button>
      <span class="small muted" style="margin-left:10px">按得分點逐點對照</span></div><div id="shortres"></div>`;
  }

  function bindQ(q) {
    if (q.type === "mc" || q.type === "tf") {
      // bindings are inline
    }
  }

  function answerMC(i) {
    const q = curQ();
    if (q._done) return;
    q._done = true;
    const ok = i === q.answer;
    $$("#opts .opt").forEach(b => {
      const bi = +b.dataset.i;
      b.disabled = true;
      if (bi === q.answer) b.classList.add("right");
      if (bi === i && !ok) b.classList.add("wrong");
    });
    let why = '<div class="why on"><b>正解：' + "ABCD"[q.answer] + "</b>　" + esc(q.why[q.answer]) + "</div>";
    if (!ok) why += '<div class="why"><b>你選 ' + "ABCD"[i] + "：</b>" + esc(q.why[i]) + "</div>";
    if (q.stat) why += '<p class="small muted mt8">2025 年全港平均得分：' + q.stat + "%</p>";
    $("#qres").innerHTML = why;
    record(q, ok ? q.marks : 0);
    session.results[q.id] = ok ? q.marks : 0;
    foot("下一題");
  }
  function answerTF(v) {
    const q = curQ();
    if (q._done) return;
    q._done = true;
    const ok = v === q.answer;
    $$("#opts .opt").forEach(b => {
      b.disabled = true;
      const isTrue = b.dataset.i === "1";
      if (isTrue === q.answer) b.classList.add("right");
      if (isTrue === v && !ok) b.classList.add("wrong");
    });
    $("#qres").innerHTML = '<div class="why on"><b>' + (q.answer ? "正確" : "錯誤") + "</b>　" + esc(q.why[0]) + "</div>";
    record(q, ok ? q.marks : 0);
    session.results[q.id] = ok ? q.marks : 0;
    foot("下一題");
  }
  function submitFill() {
    const q = curQ();
    if (q._done) return;
    const vals = q.parts.map((p, i) => ($("#f" + i) || {}).value || "");
    q._done = true;
    const r = gradeFill(q, vals);
    q.parts.forEach((p, i) => {
      const el = $("#fr" + i);
      const pt = r.pts[i];
      if (el) el.innerHTML = (pt.sc > 0 ? '<span style="color:var(--ok)">○ ' + pt.sc + " 分</span>" : '<span style="color:var(--accent)">✗</span>')
        + '　參考：' + esc(p.ans) + (p.stat ? '　<span class="muted">（' + p.stat + "%）</span>" : "")
        + (p.trap ? '<div class="small muted mt8">' + esc(p.trap) + "</div>" : "");
    });
    $("#fillres").innerHTML = resultHead(r.got, q.marks, vals.every(v => !norm(v)) ? "未作答，以下是參考語譯" : "逐項對照");
    record(q, r.got);
    session.results[q.id] = r.got;
    foot("下一題");
  }
  function submitShort() {
    const q = curQ();
    if (q._done) return;
    const text = ($("#ans") || {}).value || "";
    const blank = norm(text).length < 2;
    q._done = true;
    const r = gradeShort(q, text);
    let html = resultHead(r.got, q.marks, blank ? "你未作答，下面是完整答案與得分點" : "已逐點對照你的答案");
    html += '<div class="mt12">' + r.pts.map(x => `
      <div class="pt ${x.hit ? "hit" : "miss"}">
        <div class="ic">${x.hit ? "○" : "✗"}</div>
        <div><p>${esc(x.p.label)}</p></div>
        <div class="s">${x.hit ? x.p.m + " / " + x.p.m : "0 / " + x.p.m} 分</div>
      </div>`).join("") + "</div>";
    if (q.framework) html += '<div class="frame"><h4>答題框架</h4>' + esc(q.framework) + "</div>";
    if (q.trap) html += '<div class="trap"><h4>已知失分位</h4><p>' + esc(q.trap) + "</p></div>";
    if (q.sample) html += '<details class="sample" ' + (blank ? "open" : "") + '><summary>看評卷參考示例</summary><div class="in">' + esc(q.sample) + "</div></details>";
    $("#shortres").innerHTML = html;
    record(q, r.got);
    session.results[q.id] = r.got;
    haptic(10);
    if (r.got >= q.marks && q.marks >= 2) success("滿分 " + trim(r.got) + " / " + q.marks);
    foot("下一題");
  }
  function resultHead(got, marks, note) {
    const pctv = pct(got, marks);
    return `<div class="mt16" style="display:flex;align-items:center;gap:14px">
      <div class="seal"><b>${trim(got)}</b><span>／ ${marks}</span></div>
      <div><b>${pctv >= 85 ? "站得住" : pctv >= 50 ? "拿到部分分數" : "這題仍未過關"}</b>
      <p class="small muted">${esc(note)}</p></div></div>`;
  }
  function trim(n) { return Number.isInteger(n) ? n : n.toFixed(1); }
  function foot(label) {
    $("#qfoot").innerHTML = '<button class="btn primary block" onclick="App.next()">' + label + " →</button>";
  }
  function curQ() { return QUESTIONS.find(x => x.id === session.qids[session.i]); }
  function next() {
    const q = curQ();
    if (q) delete q._done;
    session.i++;
    if (session.i >= session.qids.length) renderSummary($("#app"));
    else renderPlay($("#app"));
  }

  function renderSummary(app) {
    const total = Object.values(session.results).reduce((a, b) => a + b, 0);
    let marks = 0;
    session.qids.forEach(id => { const q = QUESTIONS.find(x => x.id === id); if (q) marks += q.marks; });
    if (session.kind === "diag") { state.diagDone = true; save(); }
    const ts = tagStats();
    const weak = Object.entries(ts).filter(x => x[1].n).sort((a, b) => a[1].pct - b[1].pct).slice(0, 2);
    app.innerHTML = `
      <div class="eyebrow">${session.timeUp ? "時間到" : "完成"}</div>
      <h1>${session.timeUp ? "時間到，交卷" : "這一節做完了"}</h1>
      <div class="card mt16">
        <div style="display:flex;align-items:center;gap:16px">
          <div class="seal"><b>${trim(total)}</b><span>／ ${marks}</span></div>
          <div><b>${pct(total, marks)}%</b><p class="small muted">本節得分率</p></div>
        </div>
        ${weak.length ? `<div class="hr"></div><p class="small muted">目前最弱的兩類：</p>
        <div class="pill-row">${weak.map(x => '<span class="chip warn">' + x[0] + " " + x[1].pct + "%</span>").join("")}</div>
        <p class="small muted mt8">下一次「弱點練習」會優先出這兩類題目。</p>` : ""}
      </div>
      <button class="btn primary block" onclick="App.goto('#/home')">返回今日</button>
      <div class="mt12"><button class="btn block" onclick="App.goto('#/progress')">看弱點分析</button></div>`;
  }

  /* ---------- 字詞卡 ---------- */
  function cardPool() {
    let list = allWords();
    if (cardFilter.texts.length) list = list.filter(w => cardFilter.texts.indexOf(w.textId) >= 0);
    return list;
  }
  function buildCardQueue() {
    const list = cardPool();
    const now = Date.now();
    const due = list.filter(w => { const st = state.words[w.key]; return !st || st.due <= now; });
    let pool = shuffle(due.length ? due : list);
    if (cardFilter.count > 0) pool = pool.slice(0, cardFilter.count);
    return pool.map(w => w.key);
  }

  function renderCards(app) {
    const inSession = cardQueue.length > 0;

    if (!inSession) {
      const pool = cardPool();
      const dueN = pool.filter(w => { const st = state.words[w.key]; return !st || st.due <= Date.now(); }).length;
      app.innerHTML = `
        <div class="eyebrow">字詞</div>
        <h1>字詞卡</h1>
        <p class="lead mt8">選篇章與張數。每張先顯示整句、標出要考的字，自己答完再翻面。</p>
        <div class="card mt16">
          <div class="card-h"><b>篇章</b><span>${pool.length} 張</span></div>
          <div class="chips" id="ctext">
            <span class="chip ${cardFilter.texts.length === 0 ? "on" : ""}" data-v="all">全部</span>
            ${TEXTS.filter(t => t.done).map(t => `<span class="chip ${cardFilter.texts.indexOf(t.id) >= 0 ? "on" : ""}" data-v="${t.id}">${esc(t.short)}</span>`).join("")}
          </div>
          <p class="small muted mt8">可選多篇；再按一次取消。</p>
          <div class="card-h mt16"><b>張數</b><span>到期 ${dueN} 張</span></div>
          <div class="chips" id="ccount">
            ${[10, 20, 50, 0].map(v => `<span class="chip ${cardFilter.count === v ? "on" : ""}" data-v="${v}">${v ? v + " 張" : "全部"}</span>`).join("")}
          </div>
        </div>
        <button class="btn primary block" onclick="App.startCards()">開始（${cardFilter.count > 0 ? Math.min(cardFilter.count, pool.length) : pool.length} 張）</button>
        <p class="footer-note">忘記的卡片明日重出；記住的按 1・2・4・7・15 日遞進。</p>`;
      $$("#ctext .chip").forEach(c => c.onclick = () => {
        const v = c.dataset.v;
        if (v === "all") cardFilter.texts = [];
        else {
          const i = cardFilter.texts.indexOf(v);
          if (i >= 0) cardFilter.texts.splice(i, 1); else cardFilter.texts.push(v);
        }
        renderCards(app);
      });
      $$("#ccount .chip").forEach(c => c.onclick = () => { cardFilter.count = Number(c.dataset.v); renderCards(app); });
      return;
    }

    const w = allWords().find(x => x.key === cardQueue[cardIdx]);
    if (!w) { cardIdx++; renderCards(app); return; }
    const st = wordState(w.key);
    app.innerHTML = `
      <div class="qmeta">
        <a href="#/cards" class="muted" onclick="App.resetCards(event)">← 重新選擇</a>
        <span>${cardIdx + 1} / ${cardQueue.length}</span>
        <span class="mk">第 ${st.box} 級</span>
      </div>
      <div class="flash ${cardOpen ? "open" : ""}" onclick="App.flip()">
        <div class="cq">${markWord(w.ctx, w.w)}</div>
        <div class="from">${esc(w.text)}・句中「${esc(w.w)}」是甚麼意思？</div>
        <div class="g">${esc(w.g)}</div>
        <div class="hint">先自己答，再點一下看解釋</div>
      </div>
      ${cardOpen ? `<div class="mt16" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <button class="btn" onclick="App.cardAnswer(false)">忘記了</button>
        <button class="btn primary" onclick="App.cardAnswer(true)">記得住</button>
      </div>` : '<p class="small muted mt12 center">先在心裡說出意思，再翻卡。</p>'}
      <p class="footer-note">忘記的卡片明日重出；記住的按 1・2・4・7・15 日遞進。</p>`;
  }

  function startCards() {
    cardQueue = buildCardQueue();
    cardIdx = 0;
    cardOpen = false;
    if (!cardQueue.length) { renderCards($("#app")); return; }
    renderCards($("#app"));
  }

  function flip() {
    cardOpen = !cardOpen;
    renderCards($("#app"));
  }
  function cardAnswer(ok) {
    const w = allWords().find(x => x.key === cardQueue[cardIdx]);
    if (!w) return;
    const st = wordState(w.key);
    st.seen++;
    if (ok) { st.ok++; st.box = Math.min(5, st.box + 1); }
    else { st.box = 0; }
    st.due = Date.now() + BOX_DAYS[st.box] * DAY;
    save();
    cardOpen = false;
    cardIdx++;
    if (cardIdx >= cardQueue.length) {
      cardQueue = []; cardIdx = 0;
      $("#app").innerHTML = `<div class="eyebrow">完成</div><h1>這一輪字詞做完了</h1>
        <p class="lead mt8">已掌握 ${learnedCount()} / ${allWords().length} 個字詞。到期的卡片明日再來。</p>
        <div class="mt24"><a class="btn primary block" href="#/home">返回今日</a></div>`;
      return;
    }
    renderCards($("#app"));
  }
  function reviewAll() {
    cardQueue = shuffle(cardPool()).slice(0, 10).map(w => w.key);
    cardIdx = 0;
    cardOpen = false;
    renderCards($("#app"));
  }

  /* ---------- 進度 ---------- */
  function renderProgress(app) {
    const o = overall();
    const ts = tagStats();
    const wrong = wrongQuestions().slice(0, 8);
    const learned = learnedCount(), totalW = allWords().length;
    app.innerHTML = `
      <div class="eyebrow">進度</div>
      <h1>你現在的位置</h1>
      <div class="progress-head mt16">
        <div class="seal"><b>${o.pct}</b><span>得分率</span></div>
        <div><b>已答 ${o.n} 題</b><p class="small muted">平均得分 ${trim(o.got)} / ${o.marks} 分</p></div>
      </div>

      <div class="statgrid">
        <div class="stat"><b>${learned}<span style="font-size:14px;color:var(--muted)"> / ${totalW}</span></b><span>字詞已掌握</span></div>
        <div class="stat"><b>${wrong.length}</b><span>待重寫題目</span></div>
      </div>

      <h2 class="mt24">五類題型的得分率</h2>
      <div class="card">
        ${TAGS.map(g => `<div class="tagrow">
          <span>${g}</span>
          <div class="bar ${ts[g].pct >= 70 ? "ok" : ""}"><i style="width:${ts[g].pct}%"></i></div>
          <em>${ts[g].n ? ts[g].pct + "%" : "—"}</em>
        </div>`).join("")}
        <p class="small muted mt12">得分率低於 60% 的題型，會自動排入「弱點練習」。</p>
      </div>

      <h2 class="mt24">錯題本</h2>
      ${wrong.length ? `<div class="card">
        ${wrong.map(q => `<div class="pt"><div class="ic" style="color:var(--accent)">✗</div>
          <div><p>${esc(short(q.stem, 46))}</p><p class="small muted">${esc(textName(q.text))}・${q.tag}</p></div>
          <div class="s"><button class="btn sm" onclick="App.redo('${q.id}')">重做</button></div></div>`).join("")}
      </div>` : '<div class="card"><p class="small muted">暫時沒有錯題。</p></div>'}

      <div class="card flat">
        <div class="card-h"><b>下一步</b><span>路線</span></div>
        <p class="small muted">看「學習路線」，了解為甚麼要這樣分配時間，以及 4 到 5 的分數差距在哪裡。</p>
        <div class="mt12"><a class="btn sm primary" href="#/method">看學習路線 →</a></div>
      </div>
      <div class="card flat">
        <div class="card-h"><b>版本</b><span>${androidVer() ? esc(androidVer().name) : "網頁版"}</span></div>
        <p class="small muted">App 啟動時會自動檢查更新；有新版本會在這裡提示，可直接在 App 內下載安裝。</p>
        <div class="mt12" style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn sm" onclick="App.checkUpdate(true)">檢查更新</button>
          <button class="btn sm" onclick="App.hardReload()">強制重新載入</button>
        </div>
      </div>
      <p class="footer-note">進度只存在此裝置。可在瀏覽器設定中清除。</p>`;
  }
  function short(s, n) { return s.length > n ? s.slice(0, n) + "……" : s; }
  function textName(id) { const t = id && getText(id); return t ? t.short : "跨篇"; }

  /* ---------- 學習路線 ---------- */
  function renderMethod(app) {
    app.innerHTML = `
      <div class="eyebrow">方法</div>
      <h1>最高效的溫習方式</h1>
      <p class="lead mt8">你的目標是穩 4 衝 5。以下是根據甲部佔分、歷年得分率和記憶研究排出來的次序，不是勵志說話。</p>

      <div class="card mt16">
        <div class="card-h"><b>先看清分數從哪裡來</b></div>
        <table class="simple">
          <tbody>
            <tr><th style="width:110px">甲部 12 篇</th><td>佔卷一 30%</td></tr>
            <tr><th>卷一閱讀</th><td>佔全科 40%</td></tr>
            <tr><th>換算</th><td><b>甲部 ≈ 全科 12%</b>。卷一共 80 分，甲部約 24 分。</td></tr>
          </tbody>
        </table>
        <p class="small muted mt12">甲部是唯一「範圍已知、可以練到接近滿分」的部分。其他部分靠臨場閱讀能力。所以要穩 4，先把甲部由六成拉到九成；要衝 5，再靠手法題與比較題拉開差距——這兩類正是全港平均分最低的（2025 年象徵手法題 22.3%、情理兼備題 31%）。</p>
      </div>

      <div class="card">
        <div class="card-h"><b>三輪法：同一篇讀三次，每次目的不同</b></div>
        <table class="simple">
          <tbody>
            <tr><th style="width:74px">第一輪</th><td><b>讀懂</b>：原文＋逐句語譯，每句說得出大意。約 15 分鐘。</td></tr>
            <tr><th>第二輪</th><td><b>回憶</b>：遮住語譯，看原文自己譯；字詞卡自測。約 10 分鐘。</td></tr>
            <tr><th>第三輪</th><td><b>應用</b>：做這一篇的題目，按得分點補漏。約 15 分鐘。</td></tr>
          </tbody>
        </table>
        <p class="small muted mt12">不要第一輪就背。背了但不懂，遇到手法題一樣零分——2025 年第 6 題就是例子。</p>
      </div>

      <div class="card">
        <div class="card-h"><b>每日 15 分鐘的結構</b></div>
        <p class="lead">5 分鐘記憶回收　→　7 分鐘弱點練習　→　3 分鐘錯誤重寫。</p>
        <p class="small muted mt8">三段都有即時回饋。研究上，回憶（retrieval）比重讀有效，打散練習（spacing）比一次做完有效，交錯題型（interleaving）比同一類連做有效——這三點就是「今日」頁那個次序的來源。</p>
      </div>

      <div class="card">
        <div class="card-h"><b>每週節奏</b></div>
        <table class="simple">
          <thead><tr><th>時間</th><th>做甚麼</th></tr></thead>
          <tbody>
            <tr><td class="m">週一至五</td><td>每日 15 分鐘，按「今日」頁做</td></tr>
            <tr><td class="m">週六</td><td>25 分鐘模擬卷（甲部 24 分制），計時</td></tr>
            <tr><td class="m">週日</td><td>只看錯題本，不開新篇章</td></tr>
          </tbody>
        </table>
        <p class="small muted mt12">一個篇章「通關」的標準：字詞 90%、句譯 80%、問答平均 70%。未達標不開新篇，因為半熟的篇章在考场上一分也不值。</p>
      </div>

      <div class="card">
        <div class="card-h"><b>由 4 到 5，差距在哪</b></div>
        <table class="simple">
          <tbody>
            <tr><th style="width:80px">4 級</th><td>甲部基礎題（字詞、摘錄、內容）大部分正確；手法題答得籠統，只寫手法名稱而無效果。</td></tr>
            <tr><th>5 級</th><td>手法題寫到「如何構成」與「為甚麼有效」；比較題有明確比較維度；問答用白話歸納，不抄原文。</td></tr>
            <tr><th>關鍵</th><td>每一題問答，答完之後問自己：<b>這一句有沒有一個評卷員要找的字眼？</b></td></tr>
          </tbody>
        </table>
      </div>

      <div class="card flat">
        <div class="card-h"><b>不要做的事</b></div>
        <p class="small muted">不要抄原文當答案（扣語表分）；不要只背佳句；不要跳過字詞直接做長問答；不要在未熟一篇時開下一篇。</p>
      </div>

      <p class="footer-note">方法依據：歷年考評局教師會議簡報的題目得分率與考生表現分析。</p>`;
  }

  /* ---------- 按壓水波 ---------- */
  document.addEventListener("pointerdown", function (e) {
    const t = e.target.closest(".btn, .chip, .opt, .word, .textrow");
    if (!t) return;
    const r = t.getBoundingClientRect();
    if (!r.width) return;
    const size = Math.max(r.width, r.height) * 1.6;
    const sp = document.createElement("i");
    sp.className = "m-ripple";
    sp.style.pointerEvents = "none";
    sp.style.width = sp.style.height = size + "px";
    sp.style.left = (e.clientX - r.left - size / 2) + "px";
    sp.style.top = (e.clientY - r.top - size / 2) + "px";
    t.appendChild(sp);
    setTimeout(() => sp.remove(), 560);
  }, { passive: true });

  /* ---------- 滿分回饋 ---------- */
  function success(label) {
    const el = document.createElement("div");
    el.className = "m-success";
    el.innerHTML = '<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22"/><path d="M15.5 26.5l7.2 7.2L37 18.5"/></svg><b>' + (label || "滿分") + "</b>";
    document.body.appendChild(el);
    haptic([10, 40, 18]);
    setTimeout(() => el.classList.add("out"), 860);
    setTimeout(() => el.remove(), 1220);
  }


  /* ---------- App 更新檢查 ---------- */
  function androidVer() {
    try {
      if (window.AndroidApp && AndroidApp.versionCode) {
        return { code: AndroidApp.versionCode(), name: AndroidApp.versionName() };
      }
    } catch (e) {}
    return null;
  }
  function modal(html) {
    const d = document.createElement("div");
    d.className = "modal-mask";
    d.innerHTML = '<div class="modal">' + html + "</div>";
    d.addEventListener("click", e => { if (e.target === d) d.remove(); });
    document.body.appendChild(d);
    return d;
  }
  async function checkUpdate(manual) {
    const av = androidVer();
    if (!av) {
      if (manual) alert("網頁版會自動更新，不需手動下載");
      return;
    }
    try {
      const res = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
      const v = await res.json();
      if (v.versionCode > av.code) {
        const el = modal(
          '<h3>有新版本 ' + esc(v.versionName) + "</h3>" +
          '<p class="small muted">你現在是 ' + esc(av.name) + "，更新後資料不受影響。</p>" +
          '<div class="frame mt12">' + esc(v.notes || "功能與題庫更新") + "</div>" +
          '<div class="mt16"><button class="btn primary block" id="doUpd">立即下載並安裝</button></div>' +
          '<div class="mt8"><button class="btn block" id="laterUpd">稍後</button></div>'
        );
        el.querySelector("#doUpd").onclick = () => {
          el.remove();
          try { AndroidApp.installUpdate(v.apk); } catch (e) { location.href = v.apk; }
        };
        el.querySelector("#laterUpd").onclick = () => el.remove();
      } else if (manual) {
        alert("已是最新版本（" + av.name + "）");
      }
    } catch (e) {
      if (manual) alert("檢查更新失敗，請稍後再試");
    }
  }

  /* ---------- 對外介面 ---------- */
  window.App = {
    goto: go,
    gotoCards: () => go("#/cards"),
    startDiag: () => {
      const byTag = {};
      TAGS.forEach(t => { byTag[t] = shuffle(pool().filter(q => q.tag === t)).slice(0, 2).map(q => q.id); });
      const ids = [].concat(...TAGS.map(t => byTag[t]));
      startSession(shuffle(ids), "diag");
    },
    startRec: () => startSession(todayPlan().recIds, "drill"),
    startWrong: () => startSession(todayPlan().wrong, "drill"),
    startText: id => startSession(questionsFor(id).map(q => q.id), "text"),
    startList: () => {
      const y = location.hash.includes("y=2025");
      const sel = drillFilter.texts;
      let list = y ? pool().filter(q => q.year === 2025) : pool().filter(q => {
        if (sel.length && (!q.text || sel.indexOf(q.text) < 0)) return false;
        if (drillFilter.tag !== "all" && q.tag !== drillFilter.tag) return false;
        return true;
      });
      let ids = shuffle(list.map(q => q.id));
      if (drillFilter.count > 0) ids = ids.slice(0, drillFilter.count);
      startSession(ids, "drill", drillFilter.minutes);
    },
    answerMC, answerTF, submitFill, submitShort, next,
    redo: id => startSession([id], "drill"),
    flip, cardAnswer, reviewAll,
    startCards: () => startCards(),
    resetCards: (e) => { if (e) e.preventDefault(); cardQueue = []; cardIdx = 0; cardOpen = false; go("#/cards"); },
    toggleSent: el => el.classList.toggle("open"),
    toggleWord: (e, el) => { e.stopPropagation(); el.classList.toggle("open"); },
    toggleAll: () => {
      const list = $$("#sentlist .sent");
      const open = list.filter(x => x.classList.contains("open")).length > list.length / 2;
      list.forEach(x => x.classList.toggle("open", !open));
    },
    reset: () => { localStorage.removeItem(KEY); location.reload(); },
    checkUpdate: (m) => checkUpdate(!!m),
    hardReload: () => { location.href = location.pathname + "?r=" + Date.now(); },
    toggleTheme: () => {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("dse12_theme", next);
      notifyAndroid(next);
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute("content", next === "dark" ? "#0B0F17" : "#F7F8FA");
    }
  };

  function tagName(t) { return t || ""; }

  /* ---------- 啟動 ---------- */
  window.addEventListener("hashchange", route);
  route();
  setTimeout(function () { if (androidVer()) checkUpdate(false); }, 1800);
  notifyAndroid(document.documentElement.getAttribute("data-theme"));

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (reloaded) return;
      reloaded = true;
      location.reload();
    });
  }
})();
