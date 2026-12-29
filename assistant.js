/* Website assistant: a small, automated question-and-answer helper.
   It is NOT an AI model and NOT Advocate Augustin. It answers from the
   pages, posts, notifications and reading material of this website, gives
   general information only, and offers direct contact options.
   Avatar picture: avatar.svg (a cartoon drawing) next to index.html. */
(function () {
  "use strict";
  if (window.__akAssistant) return;
  window.__akAssistant = true;

  var DEFAULT_PHONE = "+91 9727613827";
  var DEFAULT_EMAIL = "advocateaugustinkhristi@gmail.com";
  var data = { contact: {}, posts: [], updates: [], library: [] };

  /* ---------- data ---------- */
  function loadEmbedded() {
    try {
      var el = document.getElementById("site-state");
      if (el) data = JSON.parse(el.textContent);
    } catch (e) {}
  }
  function loadData() {
    loadEmbedded();
    try {
      fetch("data.json", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (j && j.posts) data = j; })
        .catch(function () {});
    } catch (e) {}
  }
  function today() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  function isLive(p) {
    return !p.date || p.date <= today() || /[?&]preview=1/.test(location.search);
  }
  function lang() {
    try { return localStorage.getItem("ak-lang") === "hi" ? "hi" : "en"; } catch (e) { return "en"; }
  }

  /* ---------- styles ---------- */
  var css = [
    ".akb{position:fixed;right:14px;bottom:78px;z-index:450;width:84px;padding:0;border:0;background:none;cursor:pointer;overflow:visible;transition:transform .2s;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}",
    ".akb:hover{transform:scale(1.06)}",
    ".akb:focus-visible{outline:3px solid #1d4e89;outline-offset:3px}",
    ".akb .full{width:100%;height:auto;display:block}",
            ".akb .tip{position:absolute;right:92px;top:14%;white-space:nowrap;background:#fff;color:#0f2a4a;font:600 13px/1 system-ui,sans-serif;padding:9px 12px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.18);opacity:1;pointer-events:none;background:#1f9d57;color:#fff}",
    ".akb .tip:after{content:'';position:absolute;right:-5px;top:50%;margin-top:-5px;border:5px solid transparent;border-right:0;border-left-color:#1f9d57}",
    ".akx{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 10px;background:#e7f6ee;border-top:1px solid #cfe9db;font-size:13px;color:#14532d}",
    ".akx b{font-weight:700;margin-right:2px}",
    ".akx a{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#1f9d57;color:#fff;text-decoration:none}",
    ".akx a.alt{background:#1d4e89}",
    ".akp{position:fixed;right:16px;bottom:206px;z-index:451;width:min(360px,calc(100vw - 24px));height:min(520px,calc(100vh - 230px));display:none;flex-direction:column;background:#fff;color:#16222f;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.3);overflow:hidden;font:15px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
    ".akp.open{display:flex}",
    ".akp.akbig{width:min(520px,calc(100vw - 24px));height:min(640px,calc(100vh - 40px));bottom:20px}",
    ".akh{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#0f2a4a;color:#fff}",
    ".akh .av{width:38px;height:38px;border-radius:50%;overflow:hidden;flex:none;border:2px solid rgba(255,255,255,.7)}",
    ".akh .av img,.akh .av svg{width:100%;height:100%;object-fit:cover;display:block}",
    ".akh b{display:block;font-size:15px}.akh small{display:block;font-size:11.5px;opacity:.85;line-height:1.3}",
    ".akh .akmx{margin-left:auto;font-size:18px}.akh .akmx+button{margin-left:0}.akh button{margin-left:auto;background:transparent;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}",
    ".akm{flex:1;overflow:auto;padding:12px;background:#f3f6fa;display:flex;flex-direction:column;gap:8px}",
    ".akm .b{max-width:88%;padding:9px 12px;border-radius:14px;word-wrap:break-word;white-space:pre-wrap}",
    ".akm .bot{background:#fff;border:1px solid #dfe6ee;align-self:flex-start;border-bottom-left-radius:4px}",
    ".akm .me{background:#1d4e89;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}",
    ".akm .note{align-self:center;font-size:11.5px;color:#5b6b7c;text-align:center;padding:2px 8px}",
    ".akm a.l{display:block;margin-top:6px;color:#1d4e89;font-weight:600;text-decoration:underline}",
    ".akm .card{white-space:normal}",
    ".akm .card h4{margin:0 0 4px;font-size:15px;color:#0f2a4a}",
    ".akm .card h5{margin:10px 0 2px;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#1d4e89}",
    ".akm .card ul{margin:2px 0 0;padding-left:18px}.akm .card li{margin:2px 0}",
    ".akm .card p{margin:0}.akm .card .gn{margin-top:10px;font-size:12px;color:#5b6b7c}",
    ".akm .ch{display:inline-block;margin:4px 6px 0 0;padding:7px 11px;border-radius:999px;border:1px solid #b9c9dc;background:#fff;color:#0f2a4a;font:600 13px/1.2 inherit;cursor:pointer;text-align:left}",
    ".akm .ch:hover{background:#e8f0fa}.akm .ch.pri{background:#0f2a4a;color:#fff;border-color:#0f2a4a}",
    ".akm .gh{display:block;margin:8px 0 0;font-size:12px;font-weight:700;color:#1d4e89}",
    ".akm .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    ".akm .acts a{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#1d4e89;color:#fff;text-decoration:none}",
    ".akm .acts a.wa{background:#1f9d57}",
    ".akm .acts a,.akx a{padding:0!important;box-sizing:border-box}.akm .acts a svg,.akx a svg{width:22px;height:22px;flex:none}",
    ".akc{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 0;background:#f3f6fa}",
    ".akc button{border:1px solid #b9c9dc;background:#fff;color:#0f2a4a;border-radius:999px;padding:6px 11px;font-size:12.5px;cursor:pointer}",
    ".akc button:hover{background:#e8f0fa}",
    ".akf{display:flex;gap:8px;padding:10px;background:#f3f6fa;border-top:1px solid #dfe6ee}",
    ".akf input{flex:1;min-width:0;border:1px solid #b9c9dc;border-radius:999px;padding:10px 14px;font:inherit;background:#fff;color:#16222f}",
    ".akf button{border:0;border-radius:999px;background:#0f2a4a;color:#fff;padding:0 16px;font-weight:600;cursor:pointer}",
    ".akd{display:inline-flex;gap:4px}.akd i{width:6px;height:6px;border-radius:50%;background:#8aa0b8;animation:akd 1s infinite}.akd i:nth-child(2){animation-delay:.15s}.akd i:nth-child(3){animation-delay:.3s}",
    "@keyframes akd{0%,60%,100%{opacity:.3}30%{opacity:1}}",
    "@media (max-width:520px){.akp.akbig{right:8px;bottom:8px;width:calc(100vw - 16px);height:calc(100vh - 90px)}.akb{bottom:74px;right:10px;width:70px}.akp{right:12px;bottom:178px;height:min(480px,calc(100vh - 200px))}}",
    "@media print{.akb,.akp{display:none!important}}"
  ].join("\n");

  /* ---------- avatar ---------- */
  var fallbackSvg =
    '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" fill="#1d4e89"/><circle cx="32" cy="25" r="11" fill="#f1d3b3"/><path d="M10 64c2-16 12-22 22-22s20 6 22 22z" fill="#0f2a4a"/><path d="M27 42l5 8 5-8z" fill="#fff"/><path d="M21 22c0-8 5-12 11-12s11 4 11 12c-3-5-7-7-11-7s-8 2-11 7z" fill="#2a2018"/></svg>';
  function avatarEl() {
    var wrap = document.createElement("span");
    wrap.className = "av";
    var img = new Image();
    img.alt = "";
    img.onerror = function () { wrap.innerHTML = fallbackSvg; };
    img.src = "avatar-head.jpg?v=5";
    wrap.appendChild(img);
    return wrap;
  }

  /* ---------- text (English + Hindi) ---------- */
  var T = {
    en: {
      title: "Virtual assistant",
      sub: "Automated assistant, not Advocate Augustin",
      tip: "Ask Augustin",
      askbar: "Other query?",
      big: ["Make bigger", "Make smaller"],
      ph: "Type your question",
      send: "Send",
      hello: "Hello, I am the automated assistant of this website. I can point you to the information on these pages: areas of work, blog posts, notifications and reading material.",
      rule: "I am not a lawyer and not Advocate Augustin. My replies are general information, not legal advice, and no advocate-client relationship is created by chatting with me.",
      chips: ["Services and schemes", "Latest notifications", "Blog topics", "Reading material", "Other query"],
      gChoose: "Choose a service:", gTopic: "Choose a topic:", gWhat: "What it is", gLegal: "Legal basis", gRead: "Read the full note", gBack: "Back", gHome: "All services", gNote: "General information, not legal advice. Please check the current law and notification before acting.", gEng: "",
      about: "Advocate Augustin N Khristi practises in Vadodara, Gujarat. Enrolment: G/8754/2026, enrolled on 25 October 2026. He has two years of practical experience across legal, tax, finance and industrial work, including customs matters for industrial clients. The About page has more.",
      services: "The website covers these areas: customs and foreign trade, Free Trade Agreements, company law, intellectual property, and industrial and labour laws. Open the Services page for the detail on each.",
      blogsIntro: "These posts on the website may help:",
      noPost: "I could not find a post on that. You can browse all posts on the Blogs page.",
      updatesIntro: "The latest notifications on the website:",
      libIntro: "Reading material and bare acts available on the website:",
      legal: "I cannot give legal advice or an opinion on a particular case. What I can do is point to general information on this website. If you wish to put a matter before Advocate Augustin, that is entirely your own choice, and you may use the options below.",
      hire: "Under the Bar Council of India rules, an advocate cannot advertise or solicit work through a website, so I cannot recommend or invite you to engage anyone. If you yourself wish to get in touch with Advocate Augustin, the options are below.",
      contact: "You can ask Advocate Augustin directly, on your own, by WhatsApp or email below. Sending a message does not create an advocate-client relationship.",
      disclaimer: "This website is for information only. It is not an advertisement or solicitation, and nothing on it is legal advice. The full disclaimer is shown when you enter the website.",
      lang: "You can switch between English and Hindi with the button at the top of the page.",
      thanks: "You are welcome. Ask anything else about this website.",
      pagesIntro: "These pages on the website may help:",
      fallback: "I am not sure I understood. You can try the buttons above, or ask about customs, MOOWR, FTAs, company law, intellectual property, labour laws, notifications or reading material. If it is something specific, you may contact Advocate Augustin directly.",
      more: "More on this website",
      wa: "WhatsApp", mail: "Email", call: "Call",
      waText: "Hello Advocate Augustin, I visited your website and I have a query.",
      mailSub: "Query from website visitor"
    },
    hi: {
      title: "यहाँ पूछें",
      sub: "स्वचालित सहायक, एडवोकेट ऑगस्टिन नहीं",
      tip: "ऑगस्टिन से पूछें",
      askbar: "अन्य प्रश्न?",
      big: ["बड़ा करें", "छोटा करें"],
      ph: "अपना प्रश्न लिखें",
      send: "भेजें",
      hello: "नमस्ते, मैं इस वेबसाइट का स्वचालित सहायक हूँ। मैं इन पृष्ठों की जानकारी बता सकता हूँ: कार्य क्षेत्र, ब्लॉग, अधिसूचनाएँ और पठन सामग्री।",
      rule: "मैं वकील नहीं हूँ और न ही एडवोकेट ऑगस्टिन हूँ। मेरे उत्तर सामान्य जानकारी हैं, कानूनी सलाह नहीं, और मुझसे बात करने से वकील-मुवक्किल संबंध नहीं बनता।",
      chips: ["सेवाएँ और योजनाएँ", "ताज़ा अधिसूचनाएँ", "ब्लॉग विषय", "पठन सामग्री", "अन्य प्रश्न"],
      gChoose: "एक सेवा चुनें:", gTopic: "एक विषय चुनें:", gWhat: "यह क्या है", gLegal: "कानूनी आधार", gRead: "पूरा नोट पढ़ें", gBack: "वापस", gHome: "सभी सेवाएँ", gNote: "यह सामान्य जानकारी है, कानूनी सलाह नहीं। कार्य करने से पहले वर्तमान कानून और अधिसूचना देखें।", gEng: "विवरण अंग्रेज़ी में हैं।",
      about: "एडवोकेट ऑगस्टिन एन ख्रिस्ती वडोदरा, गुजरात में प्रैक्टिस करते हैं। नामांकन: G/8754/2026, 25 अक्टूबर 2026 को नामांकित। उन्हें कानूनी, कर, वित्त और औद्योगिक कार्यों में दो वर्ष का व्यावहारिक अनुभव है। अधिक जानकारी के लिए परिचय पृष्ठ देखें।",
      services: "वेबसाइट इन क्षेत्रों को कवर करती है: सीमा शुल्क और विदेश व्यापार, मुक्त व्यापार समझौते, कंपनी कानून, बौद्धिक संपदा, और औद्योगिक एवं श्रम कानून। प्रत्येक का विवरण सेवा पृष्ठ पर है।",
      blogsIntro: "वेबसाइट की ये पोस्ट काम आ सकती हैं:",
      noPost: "इस विषय पर मुझे कोई पोस्ट नहीं मिली। सभी पोस्ट ब्लॉग पृष्ठ पर देख सकते हैं।",
      updatesIntro: "वेबसाइट पर ताज़ा अधिसूचनाएँ:",
      libIntro: "वेबसाइट पर उपलब्ध पठन सामग्री और अधिनियम:",
      legal: "मैं कानूनी सलाह या किसी विशेष मामले पर राय नहीं दे सकता। मैं केवल इस वेबसाइट की सामान्य जानकारी की ओर इशारा कर सकता हूँ। यदि आप कोई विषय एडवोकेट ऑगस्टिन के सामने रखना चाहें, तो यह पूरी तरह आपकी अपनी इच्छा है, और आप नीचे के विकल्प उपयोग कर सकते हैं।",
      hire: "बार काउंसिल ऑफ इंडिया के नियमों के अनुसार वकील वेबसाइट के माध्यम से विज्ञापन या काम का आग्रह नहीं कर सकता, इसलिए मैं किसी को नियुक्त करने की सलाह या निमंत्रण नहीं दे सकता। यदि आप स्वयं एडवोकेट ऑगस्टिन से संपर्क करना चाहें, तो विकल्प नीचे हैं।",
      contact: "आप स्वयं एडवोकेट ऑगस्टिन से सीधे व्हाट्सऐप या ईमेल पर पूछ सकते हैं। संदेश भेजने से वकील-मुवक्किल संबंध नहीं बनता।",
      disclaimer: "यह वेबसाइट केवल जानकारी के लिए है। यह विज्ञापन या काम का आग्रह नहीं है, और इस पर कुछ भी कानूनी सलाह नहीं है। पूरी अस्वीकरण सूचना वेबसाइट में प्रवेश करते समय दिखाई जाती है।",
      lang: "पृष्ठ के ऊपर के बटन से आप अंग्रेज़ी और हिंदी के बीच बदल सकते हैं।",
      thanks: "आपका स्वागत है। इस वेबसाइट के बारे में कुछ और पूछ सकते हैं।",
      pagesIntro: "वेबसाइट के ये पृष्ठ आपके काम आ सकते हैं:",
      fallback: "मैं समझ नहीं पाया। ऊपर के बटन आज़मा सकते हैं, या सीमा शुल्क, MOOWR, FTA, कंपनी कानून, बौद्धिक संपदा, श्रम कानून, अधिसूचनाएँ या पठन सामग्री के बारे में पूछ सकते हैं। कोई विशेष बात हो तो आप एडवोकेट ऑगस्टिन से सीधे संपर्क कर सकते हैं।",
      more: "वेबसाइट पर और जानकारी",
      wa: "व्हाट्सऐप पर पूछें", mail: "ईमेल से पूछें", call: "कॉल",
      waText: "नमस्ते एडवोकेट ऑगस्टिन, मैंने आपकी वेबसाइट देखी है और मेरा एक प्रश्न है।",
      mailSub: "वेबसाइट आगंतुक का प्रश्न"
    }
  };
  function tx() { return T[lang()]; }

  /* ---------- search over posts ---------- */
  var STOP = ("the a an and or of to in on for is are was were be by with at as it this that from what how why when who which can i you my me we our your do does did about tell please show give " +
    "hai hain ka ki ke ko se me mein par aur kya kaise").split(" ");
  var ALIAS = {
    moowr: "moowr manufacture warehouse", warehouse: "warehouse moowr bonded", warehousing: "warehouse",
    fta: "fta agreement origin", origin: "origin fta",
    epcg: "epcg export promotion capital", emi: "emi", dgft: "dgft", cbic: "cbic",
    trademark: "trade mark trademark", trademarks: "trade mark trademark", copyright: "copyright", patent: "patent", patents: "patent",
    labour: "labour labor wages industrial code", labor: "labour labor wages industrial code", wages: "wages code",
    posh: "posh harassment", company: "company companies act", llp: "llp", customs: "customs", duty: "duty customs",
    antidumping: "anti-dumping dumping", dumping: "anti-dumping dumping", valuation: "valuation", tariff: "tariff",
    advance: "advance ruling", ruling: "ruling", epr: "epr extended producer", bis: "bis standards"
  };
  function tokens(q) {
    var raw = q.toLowerCase().replace(/[^a-z0-9\u0900-\u097f\s\-]/g, " ").split(/\s+/);
    var out = [];
    raw.forEach(function (w) {
      if (!w || w.length < 3 && !ALIAS[w]) return;
      if (STOP.indexOf(w) > -1) return;
      out.push(w);
      if (ALIAS[w]) ALIAS[w].split(" ").forEach(function (a) { if (out.indexOf(a) < 0) out.push(a); });
    });
    return out;
  }
  function searchPosts(q) {
    var tk = tokens(q);
    if (!tk.length) return [];
    var res = [];
    (data.posts || []).filter(isLive).forEach(function (p) {
      var title = (p.title || "").toLowerCase(), ex = (p.excerpt || "").toLowerCase(),
          body = (p.body || "").toLowerCase(), cat = (p.cat || "").toLowerCase(), sc = 0;
      tk.forEach(function (w) {
        if (title.indexOf(w) > -1) sc += 4;
        if (ex.indexOf(w) > -1) sc += 2;
        if (cat.indexOf(w) > -1) sc += 1;
        if (body.indexOf(w) > -1) sc += 1;
      });
      if (sc >= 4) res.push({ p: p, s: sc });
    });
    res.sort(function (a, b) { return b.s - a.s || ((b.p.date || "") > (a.p.date || "") ? 1 : -1); });
    return res.slice(0, 3).map(function (x) { return x.p; });
  }

  function searchPages(q) {
    var tk = tokens(q), pg = window.AK_PAGES || [], res = [];
    if (!tk.length) return [];
    pg.forEach(function (x) {
      var t = x[0].toLowerCase(), sc = 0;
      tk.forEach(function (w) { if (w.length > 2 && t.indexOf(w) > -1) sc += 1; });
      if (sc >= 1) res.push({ x: x, s: sc });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    var top = res.length ? res[0].s : 0;
    return res.filter(function (r) { return r.s === top; }).slice(0, 3).map(function (r) { return r.x; });
  }

  /* ---------- UI ---------- */
  var btn, panel, msgs, chips, input, askBar, askWa, askMail, opened = false, started = false, lastUser = "";

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function scroll() { msgs.scrollTop = msgs.scrollHeight; }
  function bubble(text, who) {
    var b = el("div", "b " + who, text);
    msgs.appendChild(b); scroll(); return b;
  }
  function note(text) { msgs.appendChild(el("div", "note", text)); scroll(); }
  function link(parent, href, text) {
    var a = el("a", "l", text); a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else a.addEventListener("click", function () { if (window.innerWidth < 700) close(); });
    parent.appendChild(a);
  }
  function phone() { return (data.contact && data.contact.phone) || DEFAULT_PHONE; }
  function email() { return (data.contact && data.contact.email) || DEFAULT_EMAIL; }
  function digits() {
    var d = String(phone()).replace(/\D/g, "");
    if (d.length === 10) d = "91" + d;
    return d;
  }
  var IC = {
    wa: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.88 2.4 1 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    call: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
  };
  function icon(a, kind, label) { a.innerHTML = IC[kind]; a.setAttribute("aria-label", label); a.title = label; return a; }
  function contactActions(b) {
    var t = tx(), q = lastUser ? (t.waText + "\n\n" + lastUser) : t.waText;
    var acts = el("div", "acts");
    var wa = icon(el("a", "wa", ""), "wa", t.wa); wa.href = "https://wa.me/" + digits() + "?text=" + encodeURIComponent(q);
    wa.target = "_blank"; wa.rel = "noopener noreferrer";
    var em = icon(el("a", "", ""), "mail", t.mail);
    em.href = "mailto:" + email() + "?subject=" + encodeURIComponent(t.mailSub) + "&body=" + encodeURIComponent(q);
    var cl = icon(el("a", "", ""), "call", t.call); cl.href = "tel:+" + digits();
    acts.appendChild(wa); acts.appendChild(em); acts.appendChild(cl);
    b.appendChild(acts);
  }
  function reply(build, withContact) {
    var dots = el("div", "b bot");
    var d = el("span", "akd"); d.innerHTML = "<i></i><i></i><i></i>";
    dots.appendChild(d); msgs.appendChild(dots); scroll();
    setTimeout(function () {
      msgs.removeChild(dots);
      var b = el("div", "b bot");
      build(b);
      if (withContact) contactActions(b);
      msgs.appendChild(b); scroll();
    }, 450);
  }
  function text(b, s) { b.appendChild(document.createTextNode(s)); }

  /* ---------- intents ---------- */
  function answer(q) {
    var t = tx(), s = q.toLowerCase().trim();
    if (/^(hi|hello|hey|namaste|namaskar|good (morning|afternoon|evening))\b|नमस्ते|नमस्कार/.test(s))
      return reply(function (b) { text(b, t.hello); });
    if (/\b(thanks|thank you|thx)\b|धन्यवाद|शुक्रिया/.test(s))
      return reply(function (b) { text(b, t.thanks); });
    if (/\b(contact|reach|whatsapp|call|phone|number|email|mail|talk to|speak to|meet|appointment)\b|संपर्क|व्हाट्सऐप|फ़ोन|फोन|ईमेल/.test(s))
      return reply(function (b) { text(b, t.contact); }, true);
    if (/\b(hire|engage|appoint|fees?|charges?|cost|price|take my case|represent|lawyer for|need a lawyer|need an advocate|retain)\b|फीस|शुल्क|वकील चाहिए|नियुक्त/.test(s))
      return reply(function (b) { text(b, t.hire); }, true);
    if (/\b(disclaimer|solicit|advertis|bar council|rule 36)\b|अस्वीकरण|बार काउंसिल/.test(s))
      return reply(function (b) { text(b, t.disclaimer); });
    if (/\b(hindi|english|language)\b|हिंदी|हिन्दी|अंग्रेज़ी|भाषा/.test(s))
      return reply(function (b) { text(b, t.lang); });
    if (/\b(who|about|augustin|khristi|experience|enrol|enroll|qualification|background|vadodara|baroda)\b|परिचय|अनुभव|नामांकन|वडोदरा/.test(s))
      return reply(function (b) { text(b, t.about); link(b, "#about", t.more); });
    if (/\b(notification|notifications|circular|circulars|updates?|latest|new rules?)\b|अधिसूचना|परिपत्र/.test(s))
      return reply(function (b) {
        text(b, t.updatesIntro);
        (data.updates || []).filter(isLive).sort(function (a, c) { return (c.date || "") > (a.date || "") ? 1 : -1; })
          .slice(0, 4).forEach(function (u) { link(b, "#updates", u.title); });
      });
    if (/\b(reading|bare acts?|library|act book|download|pdf|statute)\b|पठन|अधिनियम/.test(s))
      return reply(function (b) {
        text(b, t.libIntro);
        (data.library || []).slice(0, 4).forEach(function (l) { link(b, l.url, l.title); });
        link(b, "#library", t.more);
      });
    if (/\b(blog|blogs|post|posts|articles?|topics?)\b|ब्लॉग|लेख/.test(s))
      return reply(function (b) {
        text(b, t.blogsIntro);
        (data.posts || []).filter(isLive).sort(function (a, c) {
          return (b2(c) - b2(a)) || ((c.date || "") > (a.date || "") ? 1 : -1);
        }).slice(0, 4).forEach(function (p) { link(b, "#post-" + p.id, p.title); });
        link(b, "#blogs", t.more);
      });
    if (/\b(services?|areas? of (work|practice)|practice areas?|what do you (do|handle)|what does (he|augustin) do|help with)\b|क्षेत्र|सेवा|कार्य/.test(s))
      return guideHome();

    var hits = searchPosts(q), phits = searchPages(q);
    var legalish = /\b(should i|can i|am i|my case|my matter|dispute|notice|court|fir|arrest|sue|legal advice|opinion|penalty|prosecut|summons|recover|divorce|custody|property)\b|मेरा मामला|नोटिस|कोर्ट/.test(s);
    if (legalish) {
      return reply(function (b) {
        text(b, t.legal);
        if (hits.length) { text(b, "\n\n" + t.blogsIntro); hits.forEach(function (p) { link(b, "#post-" + p.id, p.title); }); }
      }, true);
    }
    if (hits.length) {
      return reply(function (b) {
        text(b, t.blogsIntro);
        hits.forEach(function (p) { link(b, "#post-" + p.id, p.title); });
        if (phits.length) { text(b, "\n\n" + t.pagesIntro); phits.forEach(function (x) { link(b, x[1], x[0]); }); }
      });
    }
    if (phits.length) {
      return reply(function (b) { text(b, t.pagesIntro); phits.forEach(function (x) { link(b, x[1], x[0]); }); });
    }
    var servHit = /\b(customs|fta|moowr|epcg|company|llp|trademark|trade mark|patent|copyright|labour|labor|wages|import|export|dgft|cbic|gst)\b/.test(s);
    if (servHit) return reply(function (b) { text(b, t.noPost); link(b, "#blogs", t.more); text(b, "\n"); link(b, "#services", t.services.split(".")[0] + "."); });
    return reply(function (b) { text(b, t.fallback); }, true);
  }
  function b2(p) { return p.pin ? 1 : 0; }

  function send(v) {
    v = (v || "").trim();
    if (!v) return;
    lastUser = v;
    bubble(v, "me");
    input.value = "";
    answer(v);
  }

  /* ---------- guided services menu ---------- */
  var LIB = {
    "Code on Wages, 2019": "reading/code-on-wages-2019.pdf",
    "Industrial Relations Code, 2020": "reading/industrial-relations-code-2020.pdf",
    "Code on Social Security, 2020": "reading/code-on-social-security-2020.pdf",
    "OSH Code, 2020": "reading/osh-code-2020-bill-122.pdf",
    "Factories Act, 1948": "reading/factories-act-1948.pdf",
    "POSH Act, 2013": "reading/posh-act-2013.pdf",
    "Water Act, 1974": "reading/water-act-1974.pdf"
  };
  function G() { return window.AK_GUIDE || []; }
  function pickBtn(parent, label, fn, cls) {
    var b = el("button", "ch" + (cls ? " " + cls : ""), label); b.type = "button";
    b.addEventListener("click", function () { bubble(label, "me"); fn(); });
    parent.appendChild(b); return b;
  }
  function guideHome() {
    var t = tx();
    reply(function (b) {
      b.className = "b bot card";
      text(b, t.gChoose);
      var w = el("div"); b.appendChild(w);
      G().forEach(function (c) { pickBtn(w, c.label, function () { guideCat(c); }); });
      if (t.gEng) b.appendChild(el("div", "gn", t.gEng));
    });
  }
  function guideCat(c) {
    var t = tx();
    reply(function (b) {
      b.className = "b bot card";
      text(b, t.gTopic);
      var w = el("div"); b.appendChild(w);
      if (c.groups.length === 1) {
        c.groups[0].items.forEach(function (it) { pickBtn(w, it[0], function () { guideItem(c, c.groups[0], it); }); });
      } else {
        c.groups.forEach(function (g) {
          w.appendChild(el("span", "gh", g.t));
          g.items.forEach(function (it) { pickBtn(w, it[0], function () { guideItem(c, g, it); }); });
        });
      }
      pickBtn(w, "\u2190 " + t.gHome, guideHome, "pri");
    });
  }
  function guideItem(c, g, it) {
    var t = tx();
    reply(function (b) {
      b.className = "b bot card";
      b.appendChild(el("h4", "", it[0]));
      b.appendChild(el("p", "", it[1]));
      b.appendChild(el("h5", "", it[5] || "Benefits"));
      var u1 = el("ul"); it[2].forEach(function (x) { u1.appendChild(el("li", "", x)); }); b.appendChild(u1);
      b.appendChild(el("h5", "", t.gLegal));
      var u2 = el("ul"); it[3].forEach(function (x) { u2.appendChild(el("li", "", x)); }); b.appendChild(u2);
      var href = it[4] ? "#post-" + it[4] : (LIB[it[0]] || "");
      if (href) link(b, href, t.gRead);
      b.appendChild(el("div", "gn", t.gNote));
      var w = el("div"); b.appendChild(w);
      pickBtn(w, "\u2190 " + c.label, function () { guideCat(c); }, "pri");
      pickBtn(w, t.gHome, guideHome);
    }, true);
  }

  function renderChips() {
    var t = tx(); chips.innerHTML = "";
    var acts = [
      function () { guideHome(); },
      function () { answer("latest notifications"); },
      function () { answer("blog topics"); },
      function () { answer("reading material"); },
      function () { lastUser = ""; answer("contact"); }
    ];
    t.chips.forEach(function (c, i) {
      var b = el("button", "", c); b.type = "button";
      b.addEventListener("click", function () { bubble(c, "me"); acts[i](); });
      chips.appendChild(b);
    });
  }
  function updateAsk() {
    var t = tx(), q = (input && input.value.trim()) || lastUser;
    var txt = q ? (t.waText + "\n\n" + q) : t.waText;
    askBar.firstChild.textContent = t.askbar;
    icon(askWa, "wa", t.wa); icon(askMail, "mail", t.mail);
    askWa.href = "https://wa.me/" + digits() + "?text=" + encodeURIComponent(txt);
    askMail.href = "mailto:" + email() + "?subject=" + encodeURIComponent(t.mailSub) + "&body=" + encodeURIComponent(txt);
  }
  function applyLang() {
    var t = tx();
    updateAsk();
    if (panel._setBig) panel._setBig(panel.classList.contains("akbig"));
    panel.querySelector(".akh b").textContent = t.title;
    panel.querySelector(".akh small").textContent = t.sub;
    input.placeholder = t.ph; input.setAttribute("aria-label", t.ph);
    panel.querySelector(".akf button").textContent = t.send;
    btn.setAttribute("aria-label", t.tip);
    btn.querySelector(".tip").textContent = t.tip;
    renderChips();
  }
  function start() {
    if (started) return; started = true;
    var t = tx();
    bubble(t.hello, "bot");
    note(t.rule);
  }
  function open() {
    opened = true; panel.classList.add("open"); btn.classList.remove("hint");
    btn.setAttribute("aria-expanded", "true");
    applyLang(); start();
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
  }
  function close() {
    opened = false; panel.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    try { btn.focus(); } catch (e) {}
  }

  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    btn = el("button", "akb"); btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false");
    var fi = new Image(); fi.className = "full"; fi.alt = ""; fi.src = "avatar-full.png?v=6"; btn.appendChild(fi); btn.appendChild(el("span", "tip", ""));
    panel = el("div", "akp"); panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Website assistant");
    var head = el("div", "akh"); head.appendChild(avatarEl());
    var ttl = el("div"); ttl.appendChild(el("b", "", "")); ttl.appendChild(el("small", "", ""));
    head.appendChild(ttl);
    var mx = el("button", "akmx", "\u2922"); mx.type = "button";
    function setBig(on) { panel.classList.toggle("akbig", on); mx.textContent = on ? "\u2921" : "\u2922"; var l = tx().big; mx.setAttribute("aria-label", on ? l[1] : l[0]); mx.title = on ? l[1] : l[0]; }
    mx.addEventListener("click", function () { setBig(!panel.classList.contains("akbig")); msgs.scrollTop = msgs.scrollHeight; });
    head.appendChild(mx); panel._setBig = setBig;
    var x = el("button", "", "\u00d7"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.addEventListener("click", close);
    head.appendChild(x);
    msgs = el("div", "akm"); msgs.setAttribute("aria-live", "polite");
    chips = el("div", "akc");
    askBar = el("div", "akx"); askBar.appendChild(el("b", "", ""));
    askWa = el("a", "", ""); askWa.target = "_blank"; askWa.rel = "noopener noreferrer";
    askMail = el("a", "alt", ""); askBar.appendChild(askWa); askBar.appendChild(askMail);
    var form = el("form", "akf"); input = el("input"); input.type = "text"; input.maxLength = 300; input.autocomplete = "off";
    var sb = el("button", "", ""); sb.type = "submit"; form.appendChild(input); form.appendChild(sb);
    form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); updateAsk(); });
    input.addEventListener("input", updateAsk);
    panel.appendChild(head); panel.appendChild(msgs); panel.appendChild(chips); panel.appendChild(askBar); panel.appendChild(form);
    document.body.appendChild(btn); document.body.appendChild(panel);
    btn.addEventListener("click", function () { opened ? close() : open(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && opened) close(); });
    applyLang();
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".lang-toggle");
      if (b) setTimeout(function () { applyLang(); }, 60);
    });
    setTimeout(function () { if (!opened) { btn.classList.add("hint"); setTimeout(function () { btn.classList.remove("hint"); }, 5000); } }, 4000);
  }

  function init() { loadData(); build(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
