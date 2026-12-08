/* SystemGuard site engine: theme, RU/EN (полный), симулятор, анимации.
   Без зависимостей. Работает на GitHub Pages из коробки. */
(function () {
  "use strict";

  /* ═══════════ EN-словарь: покрывает index + все подстраницы ═══════════ */
  var EN = {
    /* навигация/вал */
    nav_features: "Features", nav_try: "Try it", nav_screens: "Screens", nav_pricing: "Pricing",
    nav_faq: "FAQ", nav_b2g: "For organizations", nav_security: "Security", nav_download: "Download",
    f_dl: "Download", f_privacy: "Privacy", f_eula: "License (EULA)", f_support: "support",

    /* герой */
    hero_h1a: "Windows", hero_h1b: "that stops hiding things from you",
    hero_lede: "Hardware monitoring, cleanup, an ECDSA-signed license and a remote console that works with zero cloud. It all runs locally; the dangerous switches can only be flipped on the PC itself.",
    hero_cta1: "Download for Windows", hero_cta2: "Poke the interface →",
    hero_f1: "Windows 10 1809+ / 11, x64", hero_f2: "free tier, forever", hero_f3: "no telemetry by default",
    hero_img_alt: "SystemGuard dashboard: CPU, GPU, memory and network in real time",

    st_1: "automated tests in the repo", st_2: "live self-checks on startup",
    st_3: "installer size", st_4: "cloud servers required to work",

    /* возможности */
    feat_kicker: "Features", feat_h2: "What's inside — no marketing",
    feat1_h: "Hardware monitoring", feat1_p: "CPU/GPU load and temperatures, memory, disks, fans, network — with 24-hour history, overheat forecast and report export.",
    feat2_h: "Cleanup & speed-up", feat2_p: "Temp files, caches, startup apps, deep sweep of leftovers from uninstalled programs. Plus one-click RAM flush and DNS reset.",
    feat3_h: "Game mode", feat3_p: "Per-game profiles: kill bloat, set priorities, switch power plan, close browsers. Installed games are auto-detected.",
    feat4_h: "Security & order", feat4_p: "File encryption, password vault, website parental control, and a baseline-audit scanner with an exportable report for inspections.",
    feat5_h: "Network", feat5_p: "Connection manager, DNS tools, hosts editor, port scanner, Wake-on-LAN and speed test — no third-party services involved.",
    feat6_h: "Telegram remote, no cloud", feat6_p: "Live screen, files, commands, mouse and keyboard through a one-time-URL tunnel. The console binds to 127.0.0.1 until you explicitly enable LAN.",

    /* симулятор */
    sim_kicker: "Interactive", sim_h2: "Click it — real UI, toy data",
    sim_lede: "Same as the app: the pill slides, switches don't lie, and \u201cmouse from the internet\u201d requires a physical PC. Hit the fake-session button and watch the red trust banner.",
    sim_rail1: "Monitor", sim_rail2: "Remote", sim_rail3: "License",
    sim_t1: "24h", sim_t2: "7d", sim_t3: "30d",
    sim_mem: "Memory", sim_net: "Network", sim_dash_note: "ready · forecast: collecting data · anomalies in 24h: none",
    sim_banner: "Remote control active: 1 (Telegram)",
    sim_sw1: "Remote console (HTTP)", sim_sw1p: "Listens on 127.0.0.1 only; outside world via tunnel",
    sim_sw2: "LAN access", sim_sw2p: "Lets other machines in the Wi-Fi open the console",
    sim_sw3: "Remote mouse & keyboard", sim_sw3p: "Enabled only here, on the PC itself",
    sim_sw4: "Shell (cmd) from chat", sim_sw4p: "The scariest switch. Also local-only",
    sim_lock: "In this demo those are off for real: in the product such switches flip only on the machine, and an org policy can ban them — but never enable them.",
    sim_btn1: "Simulate a remote action", sim_btn2: "End the session",
    sim_acc: "Account (HWID): **** **** **** **** — bound to this PC",
    sim_c1: "Free", sim_c2: "Pro / month", sim_c3: "Pro / year", sim_c4: "Pro / lifetime", sim_c5: "Enterprise",
    sim_up: "Upgrading to Enterprise stays on the same account; the old key is revoked by the server",
    sim_note: "Keys are ECDSA P-256 signed and bound to the HWID. Offline activation can't be forged — the license file is just a cache, re-verified against the signature.",
    sim_buy: "What purchasing looks like",

    /* галерея */
    gal_kicker: "Screens", gal_h2: "How it looks on real hardware",
    gal_a1: "Dark theme: monitoring dashboard", gal_a2: "Light theme: the same dashboard",
    gal_a3: "Remote console PWA on a phone", gal_a4: "License & in-app purchase screen",

    /* цены */
    pr_kicker: "Pricing", pr_h2: "Buy it right inside the app",
    pl0_h: "Free", pl0_p: "Monitoring, basic cleanup, processes, startup, Defender scan", pl_go: "Keep it",
    pl1_h: "Pro · month", pl1_p: "All Pro features for 30 days — to take it for a spin", pl_buy: "Buy",
    pl2_h: "Pro · year", pl_hit: "hit", pl2_p: "A year of Pro. Almost twice cheaper than monthly", pl_buy2: "Buy",
    pl3_h: "Pro · lifetime", pl3_p: "One payment — Pro forever, all future updates", pl_buy3: "Buy",
    pl4_h: "Enterprise · year", pl4_p: "Org policies, priority support. Upgrading from Pro keeps the account", pl_buy4: "Buy",
    pr_note: "★ = Telegram Stars. Card payments for the RU market (ERIP/Rassvet) come through a ПВТ-resident legal entity — on the roadmap now.",
    pr_img_alt: "The app's license screen with plans",

    /* безопасность */
    sec_kicker: "Security", sec_h2: "Verifiable, not \u201ctrust us\u201d",
    sec1_h: "Signed licenses and updates",
    sec1_p: "ECDSA P-256 for keys, a separate signature on the update feed: SHA-256 + signature are checked before the installer runs. Public key sits on the",
    sec_link: "security page",
    sec2_h: "Secrets never rest in plaintext",
    sec2_p: "License file, vault, account and tokens — DPAPI for the current user + AES-GCM. Old unprotected formats are readable only during migration.",
    sec3_h: "Transparent remote",
    sec3_p: "An active remote session is a red banner on the screen; every dangerous action lands in audit.jsonl. Org policy can only ban things — never enable.",

    /* faq */
    faq_kicker: "FAQ",
    q1: "Why does SmartScreen nag about the installer?",
    a1: "There's no paid Authenticode yet — signature reputation builds with time. If a fresh release still warns you, write to us.",
    q2: "Do I need a phone app?",
    a2: "No. The console is a WebApp inside the bot chat, plus a plain browser page on the same Wi-Fi.",
    q3: "Where do my data go?",
    a3: "Nowhere. The activation server sees HWID, plan and status — nothing else. Telemetry can be switched off entirely.",
    q4: "What if I move Pro → Enterprise?",
    a4: "Same account (HWID). The Enterprise key is issued on top and the old Pro key is revoked by the server automatically.",
    q5: "Can my org's admin enable remote mouse without me?",
    a5: "No. Policy can only ban. Flipping dangerous switches is the exclusive will of whoever sits at the PC.",

    cta_h: "Put Windows under local control", cta_b: "Download SystemGuard", cta_b2: "Verify SHA-256",
    cta_ch: "changelog",

    /* модалка покупки */
    m_h: "How to buy a license",
    m_1: "Open SystemGuard on your Windows PC",
    m_2: "Settings → License → pick a plan, then \u201cBuy in app\u201d",
    m_3: "Pay with Telegram Stars (or crypto) — receipt and key arrive automatically",
    m_4: "The key binds to this PC's HWID; moving machines goes through support",
    m_n: "Account = machine: license history, Pro→Enterprise upgrade and old-key revocation are baked into the model. Fastest path — just run the app.",

    /* ══ подстраницы: downloads.html ══ */
    dl_h1a: "Download,", dl_h1b: "verifiably",
    dl_lead: "Grab the installer from the official GitHub release and check its SHA-256 — the built-in updater does exactly the same: GitHub serves the hash itself (the digest field), update signatures are ECDSA P-256.",
    dl_latest: "Latest release", dl_loading: "Loading from api.github.com…",
    dl_api_note: "If this block didn't load — GitHub API rate limit (60 req/hour per IP) or offline. Direct link: SystemGuard-Releases/releases/latest",
    dl_verify_h: "How to verify the downloaded file",
    dl_verify_3: "Compare with the digest above (case-insensitive, no spaces).",
    dl_verify_note: "A match means the file is authentic. In-app updates verify both the hash and the ECDSA signature before launching the installer.",
    dl_req_h: "Requirements", dl_or: "or the bundled standalone runtime",
    dl_req3: "~150 MB on disk; admin rights only during setup",

    /* ══ подстраницы: security.html ══ */
    sec_h1a: "Security", sec_h1b: "without \u201cjust trust us\u201d",
    sec_lead: "Everything an auditor needs to verify: threat model, release cryptography and disclosure policy.",
    sec_threat_h: "Threat model & boundaries",
    sec_t1: "The console binds to 127.0.0.1 by default; LAN access is a manual switch on the PC.",
    sec_t2: "Mouse, keyboard, shell and LAN are separate toggles — enabled only locally, revoked instantly.",
    sec_t3: "Remote unlock runs only through the bot's Telegram channel; the token never enters chat.",
    sec_t4: "Every dangerous remote action lands in audit.jsonl; an active session shows as a red banner on the display.",
    sec_t5: "No telemetry beyond what you enable; the license server sees only HWID, plan and status.",
    sec_crypto_h: "Product cryptography",
    sec_c1: "Licenses: ECDSA P-256 (SG2 format), server-issued, HWID-bound; the offline signature can't be forged.",
    sec_c2: "Updates: feeds require SHA-256 + an ECDSA signature over the hash; feed hosts are allowlisted; the GitHub path verifies the API digest.",
    sec_c3: "Secrets at rest: license.dat / vault.dat / account.dat and tokens — DPAPI CurrentUser + AES-GCM.",
    sec_pubkey_h: "Signing public key (SPKI, P-256)",
    sec_pubkey_note: "The same key is embedded in the app (LicenseService). The pair was issued 2026-12-07; the previous pair never signed a sold key.",
    disc_h: "Vulnerability disclosure",
    disc_1: "Write to security@mattrixguard.ru (PGP on request). First reply within 72 hours.",
    disc_2: "No public details until patched; coordinated window — 30 days maximum.",
    disc_3: "Confirmed findings get credit in release notes and a Pro license (no cash bounty yet — indie mode).",
    known_h: "Known limitations (honestly)",
    k1: "The installer isn't Authenticode-signed yet — SmartScreen warns until reputation builds.",
    k2: "Static per-IP rate limiting on the console (correct for a loopback desktop).",
    k3: "A custom palette forces the dark theme variant.",
    known_note: "This list lives in the repo and updates every release.",

    /* ══ подстраницы: b2g.html ══ */
    b2g_h1a: "Your Windows fleet under control —", b2g_h1b: "with zero cloud",
    b2g_lead: "For schools, clinics, accounting firms and public bodies: the management server runs inside your perimeter (Docker or a single exe), data never leaves the network, reporting built in.",
    b2g_offer_h: "What the organization gets",
    b2g_o1: "On-prem server — machine catalog, policies, Enterprise licenses on an ordinary in-network box. Internet is used only for activation.",
    b2g_o2: "Baseline security report per machine: AV, updates, UAC, telemetry — CSV/JSON/PDF export for inspections.",
    b2g_o3: "PC passport — a hardware & software inventory card for asset records.",
    b2g_o4: "Transparent remote help: admin assistance with a red live-session banner and a session journal — the employee always sees when someone is at the wheel.",
    b2g_o5: "State language & localization: RU / BE / EN; import substitution for TeamViewer/AnyDesk in typical scenarios.",
    b2g_pilot_h: "14-day pilot",
    b2g_p1: "Request (button below) — we scope the fleet and install the server in your perimeter.",
    b2g_p2: "20–50 machines for 14 days: Enterprise licenses free for the pilot period.",
    b2g_p3: "Joint wrap-up: fleet baseline report + a fixed yearly per-machine price (no foreign cloud subscriptions).",
    b2g_cta: "Send a request via Telegram",
    b2g_note: "Or by e-mail: mattrix_solution@t.me · contract via a ПВТ resident, closing documents included.",
    b2g_edu_h: "For educational institutions",
    b2g_edu_p: "A training build of the baseline audit for infosec departments: students attest workstations with a real tool and get a TZZI-style report automatically. Partnership programs — same request form, mark it as \u201cuniversity\u201d.",

    /* ══ refunds.html ══ */
    nav_refunds: "Refunds", f_home: "Home",
    rf_h1: "Refund policy", rf_lead: "Digital goods can be refunded too. The rules are short — like everything else here.",
    rf_1: "Full refund within 14 days of purchase — no questions asked.",
    rf_2: "How to ask: the “Support” button inside the app (opens the bot chat) or mattrix_solution@t.me. Mention the HWID shown on the License screen.",
    rf_3: "Money returns via the same channel it arrived (Telegram Stars refund through the bot).",
    rf_4: "After a refund the license is revoked server-side; the key file on the PC fails verification on the next connection.",
    rf_5: "Re-buying after a refund — sure, no penalties.",
    rf_n: "If the product doesn't work the way this page promises, that's a warranty case even after 14 days — write to us.",

    /* ══ offering.html ══ */
    nav_offering: "Offer agreement",
    of_h1: "Public offer", of_ed: "Revision 08.12.2026 · the contract is concluded by the fact of payment",
    of_1h: "1. Parties & subject", of_e: "EULA",
    of_1p: "SystemGuard (“Licensor”) grants the buyer (“User”) a non-exclusive license to use the app under the EULA terms (link below). Plans and prices are published on this site and in the app. The offer is accepted by paying for the chosen plan.",
    of_2h: "2. License & binding",
    of_2p: "Licenses are issued server-side in SG2 format (ECDSA P-256) and bound to the account-machine (HWID). Changing tier (Pro→Enterprise) keeps the account: the old key is revoked automatically. Moving between machines goes through support.",
    of_3h: "3. Payment",
    of_3p: "Payment is accepted inside the app: Telegram Stars, crypto. Card/wallet data is handled by the payment system — it never reaches the Licensor. Receipt and key arrive automatically in the same window.",
    of_4h: "4. Term & updates",
    of_4p: "License term = the chosen plan (Lifetime — perpetual). App updates are included for the whole license term. The Licensor commits never to ship updates that secretly collect data.",
    of_5h: "5. Refunds",
    of_5p: "14 days, no questions asked, full amount — per the refund policy (link below).",
    nav_refunds2: "Refund policy",
    of_6h: "6. Liability",
    of_6p: "The app ships “as is” regarding third-party components (Windows, antivirus). Actions performed through the remote console are the responsibility of whoever enabled the switches — the console journals everything, which protects both sides. Aggregate liability of the Licensor is capped at the license payment.",
    of_7h: "7. Details",
    of_7p: "Sales run through a High Technologies Park resident; full requisites and paper documents are provided on request for accounting."
  };

  /* ═══════════ i18n ═══════════ */
  var lang = "ru", cache = {};
  function save() {
    var all = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < all.length; i++) cache[all[i].getAttribute("data-i18n")] = all[i].textContent;
    var alts = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < alts.length; j++) cache["@alt:" + alts[j].getAttribute("data-i18n-alt")] = alts[j].getAttribute("alt");
  }
  function apply(next) {
    var all = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < all.length; i++) {
      var k = all[i].getAttribute("data-i18n");
      if (!(k in cache)) cache[k] = all[i].textContent;
      all[i].textContent = (next === "ru") ? cache[k] : (EN[k] || cache[k]);
    }
    var alts = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < alts.length; j++) {
      var ak = "@alt:" + alts[j].getAttribute("data-i18n-alt");
      if (!(ak in cache)) cache[ak] = alts[j].getAttribute("alt");
      alts[j].setAttribute("alt", (next === "ru") ? cache[ak] : (EN[alts[j].getAttribute("data-i18n-alt")] || cache[ak]));
    }
    document.documentElement.lang = next;
    var b = document.getElementById("lang");
    if (b) b.textContent = (next === "ru") ? "EN" : "RU";
    try { localStorage.setItem("sg_lang", next); } catch (e) { }
    if (typeof window.__simLang === "function") window.__simLang(next);
  }

  /* ═══════════ тема ═══════════ */
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var b = document.getElementById("theme");
    if (b) b.textContent = (t === "dark") ? "☾" : "☀";
    try { localStorage.setItem("sg_theme", t); } catch (e) { }
  }
  function initTheme() {
    var saved = null; try { saved = localStorage.getItem("sg_theme"); } catch (e) { }
    var q = location.search || "";
    if (q.indexOf("light") >= 0) return setTheme("light");
    if (q.indexOf("dark") >= 0) return setTheme("dark");
    var t = saved || ((window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "dark");
    setTheme(t);
    var b = document.getElementById("theme");
    if (b) b.addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ═══════════ появление при скролле ═══════════ */
  function initReveal() {
    var els = document.querySelectorAll(".rise");
    if (!("IntersectionObserver" in window)) { for (var i = 0; i < els.length; i++) els[i].classList.add("in"); return; }
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ob.unobserve(e.target); } });
    }, { threshold: 0.12 });
    for (var j = 0; j < els.length; j++) ob.observe(els[j]);
  }
  /* ═══════════ симулятор ═══════════ */
  function initSim() {
    var rail = document.querySelectorAll(".rail button");
    if (!rail.length) return;

    function show(id) {
      var views = document.querySelectorAll(".scr .view");
      for (var i = 0; i < views.length; i++) views[i].classList.toggle("on", views[i].id === "scr-" + id);
      for (var j = 0; j < rail.length; j++) rail[j].classList.toggle("on", rail[j].getAttribute("data-scr") === id);
      if (id === "remote") placePill();
    }
    for (var i = 0; i < rail.length; i++) rail[i].addEventListener("click", function () { show(this.getAttribute("data-scr")); });

    /* пилюля вкладок — повторяет анимацию приложения */
    var tabs = document.getElementById("rangeTabs");
    function placePill() {
      if (!tabs) return;
      var act = tabs.querySelector("button.act"); if (!act) return;
      var pill = tabs.querySelector(".pill");
      pill.style.left = (act.offsetLeft) + "px";
      pill.style.width = act.offsetWidth + "px";
    }
    if (tabs) {
      var tbs = tabs.querySelectorAll("button");
      for (var t = 0; t < tbs.length; t++) tbs[t].addEventListener("click", function () {
        for (var q = 0; q < tbs.length; q++) tbs[q].classList.remove("act");
        this.classList.add("act"); placePill();
      });
    }
    window.addEventListener("resize", placePill);
    setTimeout(placePill, 60); setTimeout(placePill, 700);

    /* живые спарклайны + плитки */
    var hist = { cpu: [], gpu: [] };
    for (var s = 0; s < 40; s++) { hist.cpu.push(15 + Math.random() * 20); hist.gpu.push(10 + Math.random() * 25); }
    function pts(a) { var o = []; for (var i = 0; i < a.length; i++) o.push((i * 200 / (a.length - 1)).toFixed(1) + "," + (32 - a[i] * 0.32).toFixed(1)); return o.join(" "); }
    function paint() {
      document.getElementById("sCpu").setAttribute("points", pts(hist.cpu));
      document.getElementById("sGpu").setAttribute("points", pts(hist.gpu));
      var c = hist.cpu[hist.cpu.length - 1], g = hist.gpu[hist.gpu.length - 1];
      document.getElementById("vCpu").textContent = Math.round(c);
      document.getElementById("vGpu").textContent = Math.round(g);
      document.getElementById("pCpu").style.width = Math.min(100, c) + "%";
      document.getElementById("pGpu").style.width = Math.min(100, g) + "%";
      var r = 60 + Math.random() * 25; document.getElementById("vRam").textContent = Math.round(r);
      document.getElementById("pRam").style.width = r + "%";
      var n = 0.5 + Math.random() * 8; document.getElementById("vNet").textContent = n.toFixed(1);
      document.getElementById("pNet").style.width = Math.min(100, n * 8) + "%";
    }
    paint();
    setInterval(function () {
      hist.cpu.push(Math.max(6, Math.min(92, hist.cpu[hist.cpu.length - 1] + (Math.random() - .5) * 12))); hist.cpu.shift();
      hist.gpu.push(Math.max(4, Math.min(92, hist.gpu[hist.gpu.length - 1] + (Math.random() - .5) * 16))); hist.gpu.shift();
      paint();
    }, 800);

    /* тумблеры: lock-версию включить нельзя */
    var note = document.getElementById("lockNote");
    var toggles = document.querySelectorAll(".tgl");
    for (var k = 0; k < toggles.length; k++) toggles[k].addEventListener("click", function () {
      if (this.classList.contains("lock")) {
        note.style.display = "block";
        this.animate([{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }], { duration: 260 });
        return;
      }
      this.classList.toggle("on");
    });

    /* сессия доверия */
    var banner = document.getElementById("liveBanner");
    document.getElementById("fakeSession").addEventListener("click", function () { banner.classList.add("on"); show("remote"); });
    document.getElementById("endSession").addEventListener("click", function () { banner.classList.remove("on"); });

    /* план-чипы */
    var names = { "0": ["Free", "0"], "300": ["Pro / month", "300★"], "1800": ["Pro / year", "1800★"], "3000": ["Pro / lifetime", "3000★"], "3200": ["Enterprise / year", "3200★"] };
    var chips = document.querySelectorAll("#planChips .chip");
    function chipLang(){ }
    for (var c = 0; c < chips.length; c++) chips[c].addEventListener("click", function () {
      for (var q = 0; q < chips.length; q++) chips[q].classList.remove("on");
      this.classList.add("on");
      var n = names[this.getAttribute("data-plan")] || ["?", ""];
      document.getElementById("selPlan").textContent = this.textContent;
      document.getElementById("selPrice").textContent = n[1];
    });

    /* модалка покупки */
    function openShop(plan) {
      document.getElementById("mPlan").textContent = plan;
      document.getElementById("shop").classList.add("open");
    }
    var buyBtns = document.querySelectorAll("button.buy, #demoBuy");
    for (var b2 = 0; b2 < buyBtns.length; b2++) buyBtns[b2].addEventListener("click", function () {
      openShop(this.getAttribute("data-plan") || (lang === "ru" ? "Как в приложении" : "In-app flow"));
    });
  }

  /* ═══════════ лайтбокс галереи ═══════════ */
  function initLb() {
    var figs = document.querySelectorAll(".gal figure[data-full]");
    for (var i = 0; i < figs.length; i++) figs[i].addEventListener("click", function () {
      document.getElementById("lbimg").src = this.getAttribute("data-full");
      document.getElementById("lb").classList.add("open");
    });
    document.getElementById("lb").addEventListener("click", function (e) { if (e.target === this) this.classList.remove("open"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { var v = document.querySelectorAll(".veil.open"); for (var i = 0; i < v.length; i++) v[i].classList.remove("open"); }
    });
  }

  /* ═══════════ старт ═══════════ */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    save();
    var stored = null; try { stored = localStorage.getItem("sg_lang"); } catch (e) { }
    if (stored === "en" || (location.search || "").indexOf("en") >= 0) apply("en");
    var b = document.getElementById("lang");
    if (b) b.addEventListener("click", function () {
      lang = document.documentElement.lang === "ru" ? "en" : "ru"; apply(lang);
    });
    initReveal();
    initSim();
    initLb();
  });
})();
