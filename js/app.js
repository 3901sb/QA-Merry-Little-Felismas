function mountPhone(root, initial) {
  let cfg = initial;

  const fresh = () => ({
    screen: "lock",
    pin: "",
    tab: "home",
    kakaoTab: "friends",
    kakaoChat: null,
    kakaoMsgs: {},
    kakaoRead: {},
    kakaoBase: {},
    kakaoQ: {},
    kakaoBusy: {},
    kakaoTyping: {},
    kakaoRi: {},
    kakaoPic: {},
    stack: [],
    story: null,
    seen: {},
    liked: {},
    saved: {},
    unr: {},
    extra: {},
    typing: null,
    ri: {},
    fol: {},
    bump: {},
    lastKey: "",
    scr: {},
    taps: {},
    q: "",
    anim: false,
    shake: false,
    hold: 0,
    sl: false,
    cm: {},
    mem: null,
    mm: null,
    sx: {},
    sri: {},
    smo: null,
    phF: "all",
    phG: null,
    phSeen: false,
    smty: null,
    zoom: null,
    auto: false,
    pre: {},
    sc: {},
  });
  let S = fresh();
  root.classList.add("ps");
  root.innerHTML = '<div class="cnt"></div><div class="tl"></div>';
  const C = root.querySelector(".cnt"),
    TL = root.querySelector(".tl");
  const esc = (v) =>
    String(v == null ? "" : v).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const bc = new Map();
  const U = (s) => {
    if (!s) return "";
    if (s.slice(0, 5) !== "data:" || s.indexOf(";base64,") < 0) return s;
    let u = bc.get(s);
    if (!u) {
      try {
        const i = s.indexOf(","),
          b = atob(s.slice(i + 1)),
          n = b.length,
          a = new Uint8Array(n);
        for (let k = 0; k < n; k++) a[k] = b.charCodeAt(k);
        u = URL.createObjectURL(
          new Blob([a], { type: s.slice(5, s.indexOf(";")) }),
        );
      } catch (e) {
        u = s;
      }
      bc.set(s, u);
    }
    return u;
  };
  const P = {
    share: '<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 10.5H6v10h12v-10h-2.5"/>',
    book: '<path d="M3 5.5c3-1.4 6-1.4 9 0v14c-3-1.4-6-1.4-9 0z"/><path d="M12 5.5c3-1.4 6-1.4 9 0v14c-3-1.4-6-1.4-9 0z"/>',
    tabs: '<rect x="3" y="7.5" width="12.5" height="12.5" rx="2.5"/><path d="M8 4.5h10a2.5 2.5 0 0 1 2.5 2.5v10"/>',
    reload: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    vol: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    pluscir: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v9M7.5 12h9"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    badge:
      '<rect x="4.5" y="2.5" width="15" height="19" rx="3.5"/><path d="m12 7.5 1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.4-2.7 1.4.5-3-2.2-2.1 3-.4z" fill="currentColor"/>',
    menu: '<path d="M5 8h14M9 12h10M13 16h6"/>',
    edit: '<path d="M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13"/><path d="M18.6 3.6a2.1 2.1 0 0 1 3 3L12 16l-4 1 1-4z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    reels:
      '<rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M3 8.5h18M8.5 3 11 8.5M14 3l2.5 5.5"/><path d="m10.2 12.2 4.6 2.7-4.6 2.7z" fill="currentColor"/>',
    send: '<path d="M21.5 3 2.5 10.2l7.2 3.1 3.2 7.7z"/><path d="m21.5 3-11.8 10.3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
    heart:
      '<path d="M12 20.7s-8.7-5.1-8.7-11.3A4.9 4.9 0 0 1 12 6.5a4.9 4.9 0 0 1 8.7 2.9c0 6.2-8.7 11.3-8.7 11.3z"/>',
    comment: '<path d="M3 20.7l1.5-4.4A8.8 8.8 0 1 1 8 19.6z"/>',
    bookmark: '<path d="M6 3h12v18l-6-4.6L6 21z"/>',
    plusbox:
      '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
    back: '<path d="m15 4-8 8 8 8"/>',
    camera:
      '<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    phone:
      '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
    video:
      '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    image:
      '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    smile:
      '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5v.1M15 9.5v.1"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    bolt: '<path d="M9 3h6l-1.5 7H17l-6 11 1-8H8z"/>',
    compass:
      '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z" fill="currentColor"/>',
    note: '<path d="M5 3h10l4 4v14H5z"/><path d="M8 11h8M8 15h6"/>',
    music:
      '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  };
  const ic = (n, s, w, f) =>
    `<svg viewBox="0 0 24 24" width="${s || 24}" height="${s || 24}" fill="${f || "none"}" stroke="currentColor" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
  const IG = () => cfg.accounts.filter((a) => !a.hidden);
  const A = (id) =>
    id === "me" ? cfg.me : cfg.accounts.find((a) => a.id === id);
  const T = () => {
    let h, m;
    const x = /(\d{1,2})\s*[:：]\s*(\d{2})/.exec(cfg.time || "");
    if (x) {
      h = +x[1] % 24;
      m = +x[2] % 60;
    } else {
      const d = new Date();
      h = d.getHours();
      m = d.getMinutes();
    }
    return { h, m };
  };
  const clk = () => {
    const t = T();
    if (LANG === "th") return String(t.h).padStart(2, "0") + ":" + String(t.m).padStart(2, "0");
    return (t.h % 12 || 12) + ":" + String(t.m).padStart(2, "0");
  };
  const ampm = () => (LANG === "ko" ? (T().h < 12 ? "오전" : "오후") : "");
  const lines = (t) =>
    String(t || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  const parseOne = (raw = "") => {
    let s = String(raw || "").trim();
    if (!s) return null;
    const lead = s.startsWith(">");
    if (lead) s = s.slice(1).trim();
    let body = s,
      time = null;
    const m = s.match(
      /^(\d{4}[-/]\d{1,2}[-/]\d{1,2}\s+\d{1,2}:\d{2})\s*[|/:-]?\s*(.*)$/,
    );
    if (m) {
      time = m[1].replace(/\//g, "-");
      body = m[2].trim();
    } else {
      const m2 = s.match(
        /^(\d{4}[-/]\d{1,2}[-/]\d{1,2})\s+(\d{1,2}:\d{2})\s*[|/:-]?\s*(.*)$/,
      );
      if (m2) {
        time = m2[1] + " " + m2[2];
        body = m2[3].trim();
      }
    }
    const isMine = lead || body.startsWith(">");
    if (body.startsWith(">")) body = body.slice(1).trim();
    if (!body) return null;
    return { f: isMine ? "mine" : "them", t: body, time: time || null };
  };
  const parseThread = (t) => {
    const out = [];
    for (const line of lines(t)) {
      const x = parseOne(line);
      if (x) out.push(x);
    }
    return out.length
      ? out
      : lines(t)
          .map((s) => ({
            f: s.startsWith(">") ? "mine" : "them",
            t: s.replace(/^>/, "").trim(),
            time: null,
          }))
          .filter((x) => x.t);
  };
  const msgs = (a) => parseThread(L(a.dm)).concat(S.extra[a.id] || []);
  const cfgLastThem = (a) => {
    const p = parseThread(L(a.dm));
    return p.length > 0 && p[p.length - 1].f === "them";
  };
  const isUnr = (a) =>
    S.unr[a.id] !== undefined ? S.unr[a.id] : cfgLastThem(a);
  const unrCount = () => IG().filter(isUnr).length;
  const hs = (s) => [...String(s)].reduce((x, c) => x + c.charCodeAt(0), 0);
  const hasSt = (a) => a.stories && a.stories.length > 0;
  const wallStyle = () =>
    cfg.wallpaper ? `background-image:url('${U(cfg.wallpaper)}')` : "";
  const lockWallStyle = () =>
    cfg.lockWallpaper ? `background-image:url('${U(cfg.lockWallpaper)}')` : wallStyle();
  const view = () =>
    S.stack.length ? S.stack[S.stack.length - 1] : { t: "tab" };
  const rd = (a) =>
    a.read === "y"
      ? true
      : a.read === "n"
        ? false
        : parseThread(L(a.dm)).length > 0 &&
          parseThread(L(a.dm))[parseThread(L(a.dm)).length - 1].f === "mine" &&
          !S.typing;
  const memosList = () =>
    S.mem || (S.mem = (cfg.memos || []).filter((m) => !m.hidden).map((m) => Object.assign({}, m, { title: L(m.title), body: L(m.body), date: KT(m.date) })));
  const smsMsgs = (c) => parseThread(L(c.thread)).concat(S.sx[c.id] || []);

  const sb = () =>
    `<div class="sb"><span class="tclk">${clk()}</span><span class="r"><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg><svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M1 4.2a10 10 0 0 1 15 0M3.5 7a6.5 6.5 0 0 1 10 0"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.5-1.2 1.5-2s-.7-1.7-1.5-2z" fill="currentColor" opacity=".5"/></svg></span></div>`;
  const ring = (a, cls) => {
    const has = hasSt(a);
    return `<span class="ring ${cls || ""} ${has ? (S.seen[a.id] ? "seen" : "") : "none"}"><img src="${esc(U(a.avatar))}" alt=""></span>`;
  };

  function lock() {
    const a =
      cfg.notifyOn !== false
        ? IG().find((x) => isUnr(x) && msgs(x).length)
        : null;
    const m = a
      ? (
          msgs(a)
            .filter((x) => x.f === "them")
            .pop() || {}
        ).t
      : "";
    const d = new Date().toLocaleDateString(LOCALE[LANG], {
      month: "long",
      day: "numeric",
      weekday: "long",
    });
    const kn = kakaoNotif();
    return `<div class="wall" style="${lockWallStyle()}"></div><div class="shade"></div>${sb()}
    <div class="lk-ic">${ic("lock", 20, 2)}</div>
    <div class="lk-top"><div class="lk-date">${d}</div><div class="lk-time tclk">${clk()}</div></div>
    ${a || kn ? `<div class="lk-ns">${kn ? `<div class="notif" data-a="kakao-open" data-id="${kn.f.id}">${kkNic()}<span class="n-tx"><b>${esc(kn.f.name)}</b><span>${esc(kn.text)}</span></span><small>${K("지금")}</small></div>` : ""}${a ? `<div class="notif" data-a="unlock"><span class="n-ic">${ic("ig", 22, 2)}</span><span class="n-tx"><b>${esc(a.username)}</b><span>${esc(m)}</span></span><small>${K("지금")}</small></div>` : ""}</div>` : ""}
    <div class="lk-btns"><button class="rb" data-a="toast" data-m="${K("손전등을 사용할 수 없어요")}">${ic("bolt", 22)}</button>${cfg.cameraVideo ? `<button class="rb" data-a="camera">${ic("camera", 22)}</button>` : `<button class="rb" data-a="toast" data-m="${K("카메라를 사용할 수 없어요")}">${ic("camera", 22)}</button>`}</div>
    <button class="lang-pill" data-a="lang-cycle">${ic("globe", 14, 2)}${LANG.toUpperCase()}</button><div class="hint">${K("위로 쓸어올려서 잠금 해제")}</div><div class="hb" data-a="unlock"></div>`;
  }
  function pass() {
    const L = Math.max(1, String(cfg.passcode || "0000").length);
    const sub = {
      2: "ABC",
      3: "DEF",
      4: "GHI",
      5: "JKL",
      6: "MNO",
      7: "PQRS",
      8: "TUV",
      9: "WXYZ",
    };
    const key = (n) =>
      `<button class="k" data-a="key" data-k="${n}"><b>${n}</b><small>${sub[n] || ""}</small></button>`;
    return `<div class="wall" style="${lockWallStyle()}"></div><div class="blur"></div>${sb()}
    <div class="pw"><div class="pt">${K("암호 입력")}</div>
    <div class="dots ${S.shake ? "shake" : ""}">${Array.from({ length: L })
      .map((_, i) => `<i class="${S.pin.length > i ? "on" : ""}"></i>`)
      .join("")}</div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(key).join("")}<span></span>${key(0)}<span></span></div></div>
    <div class="pb"><button data-a="toast" data-m="${K("긴급 전화를 사용할 수 없어요")}">${K("긴급상황")}</button><button data-a="${S.pin ? "del" : "cancel"}">${S.pin ? K("삭제") : K("취소")}</button></div><div class="hb"></div>`;
  }
  function home() {
    const d = new Date(),
      wd = d.toLocaleDateString(LOCALE[LANG], { weekday: "long" }),
      n = unrCount();
    const ap = (nm, bg, inner) =>
      `<button class="app" data-a="toast" data-m="${K("미리보기에서는 사용할 수 없는 앱이에요")}"><span class="ia" style="background:${bg}">${inner}</span><span class="al">${nm}</span></button>`;
    const ap2 = (a, nm, bg, inner) =>
      `<button class="app" data-a="${a}"><span class="ia" style="background:${bg}">${inner}</span><span class="al">${nm}</span></button>`;
    const igA = `<button class="app" data-a="app"><span class="ia igi">${ic("ig", 34, 1.9)}${n > 0 ? `<i class="bd">${n}</i>` : ""}</span><span class="al">Instagram</span></button>`;
    return `<div class="wall" style="${wallStyle()}"></div>${sb()}
    <div class="hs"><div class="wrow"><div class="wg w1"><small>${K("서울")}</small><b>21°</b><span>☀️ ${K("맑음")}</span><em>${K("최고")} 24° ${K("최저")} 14°</em></div><div class="wg w2"><small>${wd}</small><b>${d.getDate()}</b><em>${K("오늘 일정 없음")}</em></div></div>
    <div class="grid">${igA}${ap2("gal", K("사진"), "#fff", `<span class="photos-icon"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>`)}${cfg.cameraVideo ? ap2("camera", K("카메라"), "#8e8e93", ic("camera", 30, 1.8)) : ap(K("카메라"), "#8e8e93", ic("camera", 30, 1.8))}${ap2("memo", K("메모"), "#fff", `<span style="position:absolute;inset:0;border-radius:15px;overflow:hidden;background:#fff"><i style="display:block;height:16px;background:#ffd34e"></i><i style="position:absolute;left:11px;right:11px;top:27px;height:2px;background:#d1d1d6;box-shadow:0 8px 0 #d1d1d6,0 16px 0 #d1d1d6"></i></span>`)}${ap2("settings", K("설정"), "#8e8e93", ic("gear", 30, 1.8))}${ap2(
      "kakao",
      K("카카오톡"),
      "#ffe812",
      `<span style="
    position:relative;
    width:43px;
    height:34px;
    border-radius:50%;
    background:#3c1e1e;
    display:grid;
    place-items:center;
    color:#ffe812;
    font-size:10px;
    font-weight:900
  ">TALK</span>`,
    )}</div></div>
    <div class="pdots"><i class="on"></i><i></i></div>
    <div class="dock">${cfg.phone ? `<button class="app" data-a="phone"><span class="ia" style="background:#34c759">${ic("phone", 32, 1.8, "currentColor")}${phMissN() ? `<i class="bd">${phMissN()}</i>` : ""}</span><span class="al">${K("전화")}</span></button>` : ap(K("전화"), "#34c759", ic("phone", 32, 1.8, "currentColor"))}${(cfg.safari || {}).embed ? ap2("safari", "Safari", "#fff", `<span style="color:#0a84ff">${ic("compass", 38, 1.6)}</span>`) : ap("Safari", "#fff", `<span style="color:#0a84ff">${ic("compass", 38, 1.6)}</span>`)}${ap2("sms", K("메시지"), "#34c759", ic("comment", 32, 1.8, "currentColor"))}${ap(K("음악"), "linear-gradient(#fa5c7c,#fa233b)", ic("music", 30, 1.9))}</div><div class="hb"></div>`;
  }
  const navbar = () => {
    const top = !S.stack.length,
      t = S.tab,
      hasU = unrCount() > 0,
      on = (x) => top && t === x;
    const b = (x, ico) =>
      `<button data-a="${x === "dm" ? "dm" : "tab"}" data-t="${x}" class="${on(x) ? "on" : ""}">${ico}</button>`;
    return `<div class="nav">${b("home", ic("home", 27, on("home") ? 2.4 : 1.8, on("home") ? "currentColor" : "none"))}${b("reels", ic("reels", 26, on("reels") ? 2.4 : 1.8))}${b("dm", ic("send", 26, on("dm") ? 2.4 : 1.8, on("dm") ? "currentColor" : "none") + (hasU ? '<i class="rd"></i>' : ""))}${b("search", ic("search", 27, on("search") ? 2.8 : 1.8))}<button data-a="tab" data-t="profile" class="${on("profile") ? "on" : ""}"><img class="me" src="${esc(U(cfg.me.avatar))}" alt=""></button></div>`;
  };
  function tray() {
    const ord = IG()
      .filter(hasSt)
      .sort((x, y) => (S.seen[x.id] ? 1 : 0) - (S.seen[y.id] ? 1 : 0));
    return `<div class="tray"><button class="st" data-a="story" data-id="me"><span class="myw">${ring(cfg.me)}<i class="pl">+</i></span><span class="sn">${K("내 스토리")}</span></button>${ord.map((a) => `<button class="st" data-a="story" data-id="${a.id}" data-tray="1">${ring(a)}<span class="sn">${esc(a.username)}</span></button>`).join("")}</div>`;
  }
  function post(a, p, i) {
    const k = a.id + ":" + i,
      lk = !!S.liked[k],
      sv = !!S.saved[k],
      imgs = (p.imgs || []).filter(Boolean),
      n = +p.likes || 0,
      cm = +p.comments || 0,
      ucm = (S.cm[k] || []).length;
    return `<article class="post"><div class="phd"><button class="pu" data-a="profile" data-id="${a.id}">${ring(a, "sm")}<span><b>${esc(a.username)}</b>${p.loc ? `<small>${esc(p.loc)}</small>` : ""}</span></button><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("menu", 22)}</button></div>
    <div class="pimg" data-k="${k}">${imgs.length > 1 ? `<div class="car">${imgs.map((s) => `<img src="${esc(U(s))}" alt="">`).join("")}</div><span class="cn">1/${imgs.length}</span>` : `<img class="one" src="${esc(U(imgs[0]))}" alt="">`}</div>
    ${imgs.length > 1 ? `<div class="dts">${imgs.map((_, j) => `<i class="${j ? "" : "on"}"></i>`).join("")}</div>` : ""}
    <div class="pac"><span class="l"><button data-a="like" data-k="${k}" class="${lk ? "lk" : ""}">${ic("heart", 26, 1.8, lk ? "currentColor" : "none")}</button><button data-a="cmt" data-id="${a.id}" data-pi="${i}">${ic("comment", 25)}</button><button data-a="toast" data-m="${K("공유했어요")}">${ic("send", 25)}</button></span><button data-a="save" data-k="${k}">${ic("bookmark", 25, 1.8, sv ? "currentColor" : "none")}</button></div>
    <div class="lkc" data-n="${n}">${F.likes((n + (lk ? 1 : 0)).toLocaleString(LOCALE[LANG]))}</div>
    <div class="pc"><b>${esc(a.username)}</b> ${esc(L(p.caption))}</div>${cm + ucm > 0 ? `<button class="pm" data-a="cmt" data-id="${a.id}" data-pi="${i}">${F.viewAll(cm + ucm)}</button>` : `<button class="pm" data-a="cmt" data-id="${a.id}" data-pi="${i}">${K("댓글 달기...")}</button>`}<div class="pa">${esc(KT(p.ago || ""))}</div></article>`;
  }
  const allPosts = () =>
    IG()
      .concat([cfg.me])
      .map((a) => (a.posts || []).map((p, i) => ({ a, p, i })));
  function feedPage() {
    const lists = allPosts(),
      mx = Math.max(0, ...lists.map((l) => l.length)),
      out = [];
    for (let r = 0; r < mx; r++)
      lists.forEach((l) => {
        if (l[r]) out.push(l[r]);
      });
    return `<div class="pg"><div class="ih"><button data-a="toast" data-m="${K("새 게시물은 미리보기에서 사용할 수 없어요")}">${ic("plus", 32, 1.6)}</button><span class="logo">Instagram</span><span class="hr"><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("badge", 28, 1.7)}</button><button data-a="toast" data-m="${K("새로운 알림이 없어요")}">${ic("heart", 28)}</button></span></div>
    <div class="sc">${tray()}${out.map((x) => post(x.a, x.p, x.i)).join("")}<div class="endm">${K("모든 게시물을 확인했어요")}</div></div></div>`;
  }
  const tiles = (lists) =>
    lists
      .map((x) => {
        const im = (x.p.imgs || []).filter(Boolean);
        return `<button data-a="post" data-id="${x.a.id}" data-pi="${x.i}"><img src="${esc(U(im[0]))}" alt="">${im.length > 1 ? `<span class="mi">${ic("grid", 18, 2, "currentColor")}</span>` : ""}</button>`;
      })
      .join("");
  function searchPage() {
    const q = (S.q || "").trim().toLowerCase();
    const res = q
      ? IG()
          .concat([cfg.me])
          .filter((a) =>
            (a.username + " " + (a.name || "")).toLowerCase().includes(q),
          )
      : null;
    const flat = [].concat(...allPosts());
    return `<div class="pg"><div class="sbar"><div class="sf">${ic("search", 18)}<input id="q" placeholder="${K("검색")}" value="${esc(S.q)}" autocomplete="off"></div></div><div class="sc">${res ? (res.length ? res.map((a) => `<button class="ur" data-a="profile" data-id="${a.id}">${ring(a, "md")}<span><b>${esc(a.username)}</b><small>${esc(a.name || "")}</small></span></button>`).join("") : `<div class="endm">${K("검색 결과가 없어요")}</div>`) : `<div class="gr">${cfg.explore && cfg.explore.length ? cfg.explore.map((s, i) => `<button data-a="zoom" data-k="x" data-i="${i}"><img src="${esc(U(s))}" alt=""></button>`).join("") : tiles(flat)}</div>`}</div></div>`;
  }
  function reelsPage() {
    const flat = [].concat(...allPosts());
    return `<div class="pg rl"><div class="rh">${K("릴스")}</div><div class="rs">${flat
      .map((x) => {
        const k = x.a.id + ":" + x.i,
          lk = !!S.liked[k],
          im = (x.p.imgs || []).filter(Boolean);
        return `<div class="reel"><img src="${esc(U(im[0]))}" alt=""><div class="rinfo"><div class="u"><img class="ca" src="${esc(U(x.a.avatar))}" alt="">${esc(x.a.username)}<span class="fb">${K("팔로우")}</span></div>${esc(L(x.p.caption))}</div><div class="rside"><button data-a="like" data-k="${k}" class="${lk ? "lk" : ""}">${ic("heart", 30, 1.8, lk ? "currentColor" : "none")}</button><button data-a="cmt" data-id="${x.a.id}" data-pi="${x.i}">${ic("comment", 28)}</button><button data-a="toast" data-m="${K("공유했어요")}">${ic("send", 28)}</button><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("more", 26)}</button></div></div>`;
      })
      .join("")}</div></div>`;
  }
  function profile(id, back) {
    const a = A(id),
      mine = id === "me",
      posts = (a.posts || []).map((p, i) => ({ a, p, i })),
      h = hs(a.username),
      f1 = 300 + ((h * 37) % 2600),
      f2 = 90 + ((h * 13) % 420);
    const fo = S.fol[id] === undefined ? true : S.fol[id];
    return `<div class="pg"><div class="ih pr">${back ? `<button data-a="back">${ic("back", 27)}</button>` : ""}<b class="pn">${esc(a.username)}${mine ? ic("chev", 16, 2.2) : ""}</b><span class="hr">${mine ? `<button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("plusbox", 26)}</button>` : ""}<button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("more", 24)}</button></span></div>
    <div class="sc"><div class="pf"><div class="pt2"><button data-a="${hasSt(a) ? "story" : "noop"}" data-id="${id}">${ring(a, "xl")}</button><div class="stats"><div><b>${posts.length}</b>${K("게시물")}</div><div><b>${a.followers ? esc(a.followers) : f1.toLocaleString(LOCALE[LANG])}</b>${K("팔로워")}</div><div><b>${a.following ? esc(a.following) : f2}</b>${K("팔로잉")}</div></div></div>
    <div class="pnm">${esc(L(a.name) || "")}</div><div class="pbio">${esc(L(a.bio) || "")}</div>
    <div class="pbt">${mine ? `<button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${K("프로필 편집")}</button><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${K("프로필 공유")}</button>` : `<button data-a="follow" data-id="${id}" class="${fo ? "" : "bl"}">${fo ? K("팔로잉") : K("팔로우")}</button><button data-a="chat" data-id="${id}">${K("메시지버튼")}</button>`}</div></div>
    <div class="tabs">${ic("grid", 24)}${ic("reels", 24)}${ic("user", 24)}</div><div class="gr">${tiles(posts)}</div>${posts.length ? "" : `<div class="endm">${K("아직 게시물이 없어요")}</div>`}</div></div>`;
  }
  function postPage(v) {
    const a = A(v.id),
      p = a.posts[v.pi];
    return `<div class="pg"><div class="ih"><button data-a="back">${ic("back", 27)}</button><b>${K("게시물")}</b><span style="width:27px"></span></div><div class="sc">${post(a, p, v.pi)}</div></div>`;
  }
  function dm() {
    const list = IG()
      .map((a, i) => ({ a, i }))
      .sort(
        (x, y) => (S.bump[y.a.id] || 0) - (S.bump[x.a.id] || 0) || x.i - y.i,
      )
      .map((x) => x.a);
    const hasN = (a) => a.note && String(L(a.note)).trim();
    const nt = [cfg.me]
      .concat(IG())
      .filter((a) => a.id === "me" || hasN(a))
      .map(
        (a) =>
          `<button class="nt" data-a="${a.id === "me" ? "toast" : "chat"}" data-id="${a.id}" data-m="${K("미리보기에서는 사용할 수 없어요")}"><span class="nb ${hasN(a) ? "" : "ph"}">${esc(hasN(a) ? L(a.note) : K("메모 남기기"))}</span><img src="${esc(U(a.avatar))}" alt=""><span class="nn">${a.id === "me" ? K("내 메모") : esc(a.name || a.username)}</span></button>`,
      )
      .join("");
    const rows = list
      .map((a) => {
        const ms = msgs(a),
          l = ms[ms.length - 1],
          u = isUnr(a),
          nm = a.name || a.username,
          ex = (S.extra[a.id] || []).length,
          tm = ex ? "방금" : a.dmAgo || "1시간";
        let sub;
        if (!l) sub = K("메시지 보내기");
        else if (l.f === "mine") sub = rd(a) ? F.seenBy(nm) : F.sent(tm);
        else sub = l.t + " · " + KT(tm);
        return `<button class="dr" data-a="chat" data-id="${a.id}" data-s="${esc((a.username + " " + (a.name || "")).toLowerCase())}"><span>${ring(a, "md")}</span><span class="dc"><span class="dn ${u ? "u" : ""}">${esc(nm)}</span><span class="dl ${u ? "u" : ""}">${esc(sub)}</span></span>${u ? '<i class="ud"></i>' : ""}</button>`;
      })
      .join("");
    return `<div class="pg"><div class="ih"><span style="width:28px"></span><b class="dmt">${esc(cfg.me.username)}${ic("chev", 17, 2.2)}${unrCount() ? '<i class="rd2"></i>' : ""}</b><button data-a="toast" data-m="${K("새 메시지는 미리보기에서 사용할 수 없어요")}">${ic("edit", 26)}</button></div>
    <div class="sc"><div class="sf big">${ic("search", 20)}<input id="dq" placeholder="${K("검색")}" autocomplete="off"></div><div class="ntr">${nt}</div><div class="tb2"><b>${K("메시지")}</b><span>${K("요청")}</span></div>${rows}</div></div>`;
  }
  function chat(id) {
    const a = A(id),
      ms = msgs(a),
      nm = a.name || a.username;
    let b = "";
    ms.forEach((m, i) => {
      const nx = ms[i + 1],
        pv = ms[i - 1],
        first = !pv || pv.f !== m.f,
        last = !nx || nx.f !== m.f;
      if (m.time) b += `<div class="time-chip">${esc(m.time)}</div>`;
      b += `<div class="row ${m.f} ${first ? "g1" : ""} ${last ? "g2" : ""}">${m.f === "them" ? (last ? `<img class="ca" src="${esc(U(a.avatar))}" alt="">` : '<i class="ca"></i>') : ""}<div class="bb ${m.f}">${esc(m.t)}</div></div>`;
    });
    if (S.typing === id)
      b += `<div class="row them g1 g2"><img class="ca" src="${esc(U(a.avatar))}" alt=""><div class="ty"><i></i><i></i><i></i></div></div>`;
    else {
      const lm = ms[ms.length - 1];
      if (lm && lm.f === "mine") {
        const tm = (S.extra[id] || []).length ? "방금" : a.dmAgo || "1시간";
        b += `<div class="seen">${rd(a) ? F.read(tm) : K("전송됨")}</div>`;
      }
    }
    return `<div class="pg chp"><div class="chh"><button data-a="back">${ic("back", 28, 2)}</button><button class="who" data-a="profile" data-id="${id}">${ring(a, "ch")}<span><b>${esc(nm)}<span class="gt">${ic("chev", 15, 2.4)}</span></b><small>${esc(a.username)}</small></span></button><span class="ic2">${ic("phone", 26, 1.9)}${ic("video", 28, 1.9)}</span></div>
    <div class="sc cs"><div class="cintro"><img src="${esc(U(a.avatar))}" alt=""><b>${esc(nm)}</b><small>${esc(a.username)} · Instagram</small><button data-a="profile" data-id="${id}">${K("프로필 보기")}</button></div><div class="ts">${esc(KT(a.dmDate || "오늘"))} ${esc(a.dmTime || (ampm() + " " + clk()).trim())}</div>${b}</div>
    <form class="cmp ${S.pre[id] ? "has" : ""}" id="cf" autocomplete="off"><button type="button" class="cb" data-a="toast" data-m="${K("카메라는 미리보기에서 사용할 수 없어요")}">${ic("camera", 22, 2)}</button><input id="ci" placeholder="${K("메시지 보내기...")}" value="${esc(S.pre[id] || "")}" autocomplete="off"><span class="io">${ic("mic", 24)}${ic("image", 24)}${ic("smile", 24)}${ic("pluscir", 25)}</span><button type="submit" class="snd">${K("보내기")}</button></form></div>`;
  }
  function storyView() {
    const a = A(S.story.id),
      st = a.stories || [],
      i = S.story.i,
      mine = S.story.id === "me";
    return `<div class="sv ${S.sl ? "" : ""}" id="sv"><img class="sbg" src="${esc(U(st[i]))}" alt=""><div class="ss"></div><button class="sz l" data-a="sprev"></button><button class="sz r" data-a="snext"></button>
    <div class="stp">${st.map((_, k) => `<span class="bar"><i class="${k < i ? "f" : k === i ? "run" : ""}"></i></span>`).join("")}</div>
    <div class="su"><img src="${esc(U(a.avatar))}" alt=""><b>${esc(a.username)}</b><span>${esc(KT(lines(L(a.storyTimes))[i] || a.storyAgo || Math.max(1, st.length - i) + "시간"))}</span><i class="sp"></i><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("more", 24)}</button><button data-a="sclose">${ic("close", 28, 2)}</button></div>
    <div class="sbt">${mine ? `<div class="act"><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("user", 22)}${K("활동")}</button><button data-a="toast" data-m="${K("미리보기에서는 사용할 수 없어요")}">${ic("more", 22)}${K("더보기")}</button></div>` : `<form class="sfm" id="sf" autocomplete="off"><input id="sin" placeholder="${esc(F.msgTo(a.username))}" autocomplete="off"><button type="button" class="sl ${S.sl ? "on" : ""}" data-a="slike">${ic("heart", 28)}</button><button type="submit">${ic("send", 27)}</button></form>`}</div></div>`;
  }
  function igRoot() {
    if (S.story) return storyView();
    const v = view();
    let body,
      nav = true;
    if (v.t === "chat") {
      body = chat(v.id);
      nav = false;
    } else if (v.t === "cmt") {
      body = cmtPage(v);
      nav = false;
    } else if (v.t === "profile") body = profile(v.id, true);
    else if (v.t === "post") body = postPage(v);
    else if (S.tab === "home") body = feedPage();
    else if (S.tab === "dm") body = dm();
    else if (S.tab === "reels") body = reelsPage();
    else if (S.tab === "search") body = searchPage();
    else body = profile("me", false);
    return `<div class="ig ${S.anim ? "opening" : ""}">${sb()}${body}${nav ? navbar() : ""}<div class="hb" data-a="home"></div></div>`;
  }

  function cmtPage(v) {
    const a = A(v.id),
      p = a.posts[v.pi],
      k = v.id + ":" + v.pi;
    const base = lines(L(p.cmts)).map((s) => {
      const i = s.indexOf(" ");
      return i > 0
        ? { u: s.slice(0, i), t: s.slice(i + 1) }
        : { u: "user", t: s };
    });
    const all = base.concat(S.cm[k] || []);
    return `<div class="pg chp"><div class="ih"><button data-a="back">${ic("back", 27)}</button><b>${K("댓글")}</b><span style="width:27px"></span></div><div class="sc"><div class="cmr"><img class="ca" src="${esc(U(a.avatar))}" alt=""><span><b>${esc(a.username)}</b> ${esc(L(p.caption))}</span></div>${all.map((c) => `<div class="cmr"><span class="cmu">${esc((c.u || "?")[0])}</span><span><b>${esc(c.u)}</b> ${esc(c.t)}<br><small>${KT(c.n ? "방금" : "1시간")}</small></span></div>`).join("")}</div><form class="cmp" id="mf" autocomplete="off"><input id="mi" placeholder="${esc(F.cmtAs(cfg.me.username))}"><button type="submit" class="snd" style="display:block">${K("게시")}</button></form></div>`;
  }
  const kakaoRaw = (id) => ((cfg.kakao || {}).chats || {})[id] || [];
  const kakaoChatOf = (id) => kakaoRaw(id).filter((m) => !m.typingStart);
  const kkBase0 = (id) => {
    const mi = kakaoRaw(id).findIndex((m) => m.typingStart);
    if (mi >= 0) return mi;
    const i = kakaoChatOf(id).findIndex((m) => m.from === "them");
    return i < 0 ? kakaoChatOf(id).length : i;
  };
  const kkAvatar = (f, cls = "") => {
      if (f.avatar) {
        return `
        <img
          class="kk-avatar ${cls}"
          src="${esc(U(f.avatar))}"
          alt=""
        >
      `;
      }

      return `
      <span class="kk-avatar kk-default ${cls}">
        ${ic("user", 27, 0, "currentColor")}
      </span>
    `;
    };
  const kkMsgHtml = (f, m, anim) => {
    const nw = anim ? " kk-new" : "";
    if (m.date) return `<div class="kk-date${nw}">${esc(m.date)}</div>`;
    const body = m.img
      ? `<div class="kk-bubble kk-pic-wrap${m.from === "me" ? " mine" : ""}"><button class="kk-pic-b" data-a="kk-zoom" data-src="${esc(m.img)}"><img class="kk-pic" src="${esc(U(m.img))}" alt=""></button></div>`
      : `<div class="kk-bubble${m.from === "me" ? " mine" : ""}">${esc(m.text)}</div>`;
    if (m.from === "me")
      return `<div class="kk-msg-row me${nw}"><small>${esc(m.time || "")}</small>${body}</div>`;
    return `<div class="kk-msg-block${nw}">${kkAvatar(f, "small")}<div class="kk-msg-content"><span class="kk-sender">${esc(f.name)}</span><div class="kk-msg-row them">${body}<small>${esc(m.time || "")}</small></div></div></div>`;
  };
  const kkMsgText = (m) => (m.img ? K("사진 메시지") : L(m.text));
  const kkStick = (sc) =>
    sc.querySelectorAll("img.kk-pic").forEach((i) => {
      if (!i.complete) i.addEventListener("load", () => (sc.scrollTop = sc.scrollHeight), { once: true });
    });
  const kkTypingHtml = (f) =>
    `<div class="kk-msg-block kk-typing kk-new">${kkAvatar(f, "small")}<div class="kk-msg-content"><span class="kk-sender">${esc(f.name)}</span><div class="kk-msg-row them"><div class="kk-bubble kk-ty"><i></i><i></i><i></i></div></div></div></div>`;
  const kkView = (m) =>
    m.date ? { date: KT(m.date) } : { from: m.from, text: L(m.text), img: m.img, time: KT(m.time) };
  const kakaoCfgFriend = (id) =>
    ((cfg.kakao || {}).friends || []).find((x) => x.id === id) || {};
  const kkCanSend = (id) => {
    const f = kakaoCfgFriend(id);
    if (f.readOnly) return false;
    if (!f.maxSend) return true;
    return (S.kakaoMsgs[id] || []).filter((m) => m.from === "me").length < f.maxSend;
  };
  const kakaoRoomMsgs = (id) => {
    const c = kakaoChatOf(id),
      b = S.kakaoBase[id] != null ? S.kakaoBase[id] : kakaoCfgFriend(id).typing ? kkBase0(id) : null;
    return (b == null ? c : c.slice(0, b)).concat(S.kakaoMsgs[id] || []);
  };
  const kakaoIsTyping = (id) => !!S.kakaoTyping[id];
  const kakaoNotif = () => {
    if (cfg.notifyOn === false) return null;
    const f = kakaoFriends().find((x) => kakaoCfgFriend(x.id).notify && !S.kakaoRead[x.id]);
    if (!f) return null;
    const lm = kakaoRoomMsgs(f.id).filter((m) => m.from === "them").pop();
    return lm ? { f, text: kkMsgText(lm) } : null;
  };
  const kkNic = () => `<span class="n-ic kk-nic"><i>TALK</i></span>`;
  function kakaoBanner() {
    const n = kakaoNotif();
    if (!n || S.kakaoBanned || S.screen === "lock" || S.screen === "pass") return;
    if (S.screen === "kakao" && S.kakaoChat === n.f.id) return;
    S.kakaoBanned = true;
    const el = document.createElement("div");
    el.className = "bn kk-bn";
    el.dataset.a = "kakao-open";
    el.dataset.id = n.f.id;
    el.innerHTML = `${kkNic()}<span class="n-tx"><b>${esc(n.f.name)}</b><span>${esc(n.text)}</span></span><small>${K("지금")}</small>`;
    TL.appendChild(el);
    let hold = false;
    el.addEventListener("mouseenter", () => (hold = true));
    el.addEventListener("mouseleave", () => (hold = false));
    const out = () => {
      if (hold) return void setTimeout(out, 800);
      el.classList.add("out");
      setTimeout(() => el.remove(), 500);
    };
    setTimeout(out, 6500);
    try {
      navigator.vibrate && navigator.vibrate(120);
    } catch (e) {}
  }
  function kakaoOpenChat(id) {
    S.kakaoChat = id;
    S.kakaoRead[id] = true;
    let play = null;
    if (kakaoCfgFriend(id).typing && S.kakaoBase[id] == null) {
      const b = kkBase0(id);
      S.kakaoBase[id] = b;
      play = kakaoChatOf(id).slice(b);
    }
    render();
    if (play) kkPlay(id, play);
    requestAnimationFrame(() => {
      const sc = C.querySelector(".kk-room-scroll");
      if (sc) {
        sc.scrollTop = sc.scrollHeight;
        kkStick(sc);
      }
    });
  }
  function openKakaoChat(id) {
    S.story = null;
    S.screen = "kakao";
    S.kakaoTab = "chats";
    kakaoOpenChat(id);
  }
  function kkPaint(id, m) {
    if (S.screen !== "kakao") return;
    const f = kakaoFriends().find((x) => x.id === id);
    if (!f) return;
    if (!S.kakaoChat) {
      const row = C.querySelector(`.kk-chat-row[data-id="${id}"]`);
      if (row) {
        const t = row.querySelectorAll("small");
        if (t[0]) t[0].textContent = f.last || "";
        if (t[1]) t[1].textContent = f.time || "";
      }
      return;
    }
    if (S.kakaoChat !== id) return;
    const sc = C.querySelector(".kk-room-scroll");
    if (!sc) return;
    sc.querySelectorAll(".kk-typing").forEach((n) => n.remove());
    if (m) sc.insertAdjacentHTML("beforeend", kkMsgHtml(f, kkView(m), true));
    if (S.kakaoTyping[id]) sc.insertAdjacentHTML("beforeend", kkTypingHtml(f));
    const lb = C.querySelector(".kk-typing-lbl");
    if (lb) lb.hidden = !S.kakaoTyping[id];
    sc.scrollTop = sc.scrollHeight;
    kkStick(sc);
  }
  function kkStep(id) {
    const q = S.kakaoQ[id] || [];
    if (!q.length) {
      S.kakaoBusy[id] = false;
      return;
    }
    S.kakaoBusy[id] = true;
    const m = q.shift(),
      s0 = S;
    const show = () => {
      if (S !== s0) return;
      S.kakaoTyping[id] = false;
      if (!m.date && !m.time) m.time = koNow();
      (S.kakaoMsgs[id] = S.kakaoMsgs[id] || []).push(m);
      kkPaint(id, m);
      setTimeout(() => S === s0 && kkStep(id), m.from === "them" ? 700 : 450);
    };
    if (m.from !== "them") return void setTimeout(show, m.date ? 0 : 550);
    const n = String(L(m.text)).length;
    setTimeout(() => {
      if (S !== s0) return;
      S.kakaoTyping[id] = true;
      kkPaint(id);
      setTimeout(show, Math.min(2800, Math.max(1300, 900 + n * 24)));
    }, 500);
  }
  function kkPlay(id, items) {
    (S.kakaoQ[id] = S.kakaoQ[id] || []).push(...items);
    if (!S.kakaoBusy[id]) kkStep(id);
  }
  function kakaoFriends() {
    return ((cfg.kakao || {}).friends || [])
      .filter((f) => !f.hidden)
      .map((f) => {
        const acc = f.account ? A(f.account) : null;
        const all = kakaoRoomMsgs(f.id).filter((m) => !m.date);
        const lm = all[all.length - 1];
        return {
          id: f.id,
          name: L(f.name) || (acc ? acc.name || acc.username : ""),
          avatar: f.avatar || (acc ? acc.avatar : "") || "",
          status: L(f.status) || "",
          unread: S.kakaoRead[f.id] ? 0 : +f.unread || 0,
          last: kakaoIsTyping(f.id) ? K("입력 중...") : lm ? kkMsgText(lm) : L(f.last) || K("카카오톡 메시지"),
          time: KT(lm ? lm.time : f.time || ""),
        };
      });
  }
  const kakaoUnread = () =>
    kakaoFriends().reduce((n, f) => n + (f.unread || 0), 0);
  const koNow = () => {
    const t = T();
    return (t.h < 12 ? "오전 " : "오후 ") + (t.h % 12 || 12) + ":" + String(t.m).padStart(2, "0");
  };
function kakaoNav(active) {
  return `
    <div class="kk-nav">

      <button
        data-a="kakao-tab"
        data-tab="friends"
        class="${active === "friends" ? "on" : ""}"
        aria-label="친구"
      >
        <svg viewBox="0 0 24 24" width="27" height="27">
          <circle
            cx="12"
            cy="7.5"
            r="4"
            fill="currentColor"
          />
          <path
            d="M5.5 21v-3.2c0-3.3 2.7-5.8 6.5-5.8s6.5 2.5 6.5 5.8V21z"
            fill="currentColor"
          />
        </svg>
      </button>


      <button
        data-a="kakao-tab"
        data-tab="chats"
        class="${active === "chats" ? "on" : ""}"
        aria-label="채팅"
      >
        <span class="kk-nav-chat">
          <svg viewBox="0 0 28 28" width="29" height="29">
            <path
              d="M14 4.5c-6.1 0-11 4-11 9
                 0 3.1 1.9 5.8 4.8 7.4
                 l-1 3.6 4.2-2.3
                 c1 .2 2 .3 3 .3
                 6.1 0 11-4 11-9s-4.9-9-11-9z"
              fill="${active === "chats" ? "currentColor" : "none"}"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
          </svg>

          ${kakaoUnread() ? `<i>${kakaoUnread()}</i>` : ""}
        </span>
      </button>


      <button
        data-a="toast"
        data-m="${K("미리보기에서는 사용할 수 없어요")}"
        aria-label="오픈채팅"
      >
        <svg viewBox="0 0 28 28" width="29" height="29">
          <path
            d="M14 2.8
               l1.5 7.1
               5.9-3.9
               -3.8 6
               7.2 1.3
               -7.2 1.5
               3.9 5.9
               -6-3.7
               -1.3 7.2
               -1.5-7.2
               -5.9 3.8
               3.7-6
               -7.1-1.3
               7.1-1.5
               -3.8-5.9
               6 3.7z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />

          <path
            d="M22 2v5M19.5 4.5h5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>


      <button
        data-a="toast"
        data-m="${K("미리보기에서는 사용할 수 없어요")}"
        aria-label="쇼핑"
      >
        <svg viewBox="0 0 28 28" width="29" height="29">
          <path
            d="M6 10h16l-1 13H7z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linejoin="round"
          />

          <path
            d="M9 10V8
               c0-2.8 2.2-5 5-5
               s5 2.2 5 5v2"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />

          <path
            d="M10 15c.8 1.4 2.2 2.1 4 2.1
               s3.2-.7 4-2.1"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          />
        </svg>
      </button>


      <button
        data-a="toast"
        data-m="${K("미리보기에서는 사용할 수 없어요")}"
        aria-label="더보기"
      >
        <svg viewBox="0 0 28 28" width="29" height="29">
          <circle cx="7" cy="14" r="1.7" fill="currentColor" />
          <circle cx="14" cy="14" r="1.7" fill="currentColor" />
          <circle cx="21" cy="14" r="1.7" fill="currentColor" />
        </svg>
      </button>

    </div>
  `;
}
  function kakao() {
    const friends = kakaoFriends();
    const avatar = kkAvatar;


    if (S.kakaoChat && !friends.some((x) => x.id === S.kakaoChat)) S.kakaoChat = null;

    if (S.kakaoChat) {
      const f = friends.find((x) => x.id === S.kakaoChat);

      const messages = kakaoRoomMsgs(f.id).map(kkView);

      return `
      <div class="ap2 kk-app kk-room">
        ${sb()}

        <div class="kk-room-head">
          <button data-a="kakao-back">
            ${ic("back", 27, 2)}
          </button>

          <b>${esc(f.name)}<small class="kk-typing-lbl"${S.kakaoTyping[f.id] ? "" : " hidden"}>${K("입력 중...")}</small></b>

          <div class="kk-room-actions">
            ${ic("search", 23)}
            ${ic("menu", 23)}
          </div>
        </div>

        <div class="kk-room-scroll">

          ${messages.map((m) => kkMsgHtml(f, m)).join("")}
          ${S.kakaoTyping[f.id] ? kkTypingHtml(f) : ""}

        </div>

        ${!kkCanSend(f.id) ? `<div class="kk-compose kk-ro">${K("이 채팅방에서는 답장할 수 없어요")}</div>` : `
        <form class="kk-compose" id="kakaoForm">
          <button
            type="button"
            class="kk-plus"
            data-a="toast"
            data-m="${K("미리보기에서는 사용할 수 없어요")}"
          >+</button>

          <div class="kk-input-wrap">
            <input
              id="kakaoInput"
              placeholder=""
              autocomplete="off"
            >

            <span>☺</span>
          </div>

          <button
            type="button"
            class="kk-hash"
            data-a="toast"
            data-m="${K("미리보기에서는 사용할 수 없어요")}"
          >#</button>
        </form>
        `}

        <div class="hb" data-a="home"></div>
      </div>
    `;
    }


    if (S.kakaoTab === "friends") {
      return `
      <div class="ap2 kk-app">
        ${sb()}

        <div class="kk-page">

          <div class="kk-header">
            <b>${K("친구")}</b>

            <div>
              <button data-a="toast" data-m="${K("검색")}">
                ${ic("search", 25)}
              </button>

              <button data-a="toast" data-m="${K("친구 추가")}">
                ${ic("user", 25)}
              </button>

              <button data-a="toast" data-m="${K("음악")}">
                ${ic("music", 24)}
              </button>

              <button data-a="toast" data-m="${K("설정")}">
                ${ic("gear", 25)}
              </button>
            </div>
          </div>

          <div class="kk-scroll">

            <button class="kk-profile me">
              ${
                cfg.me.avatar
                  ? `<img class="kk-avatar big" src="${esc(U(cfg.me.avatar))}" alt="">`
                  : `<span class="kk-avatar kk-default big">${ic("user", 30)}</span>`
              }

              <span>
                <b>${esc(L(cfg.me.name) || K("나"))}</b>
                <small>${esc(L(cfg.me.bio) || cfg.me.username || "")}</small>
              </span>
            </button>

            <div class="kk-line"></div>

            <div class="kk-section-title">
              ${F.friendsN(friends.length)}
            </div>

            ${friends
              .map(
                (f) => `
                <button
                  class="kk-profile"
                  data-a="kakao-chat"
                  data-id="${f.id}"
                >
                  ${avatar(f)}

                  <span>
                    <b>${esc(f.name)}</b>
                    ${f.status ? `<small>${esc(f.status)}</small>` : ""}
                  </span>
                </button>
              `,
              )
              .join("")}

          </div>

          ${kakaoNav("friends")}
        </div>

        <div class="hb" data-a="home"></div>
      </div>
    `;
    }


    return `
    <div class="ap2 kk-app">
      ${sb()}

      <div class="kk-page">

        <div class="kk-header">
          <b>${K("채팅")}</b>

          <div>
            <button data-a="toast" data-m="${K("검색")}">
              ${ic("search", 25)}
            </button>

            <button data-a="toast" data-m="${K("새 채팅")}">
              ${ic("plusbox", 25)}
            </button>

            <button data-a="toast" data-m="${K("설정")}">
              ${ic("gear", 25)}
            </button>
          </div>
        </div>

        <div class="kk-scroll">

          ${friends
            .map(
              (f) => `
              <button
                class="kk-chat-row"
                data-a="kakao-chat"
                data-id="${f.id}"
              >

                ${avatar(f)}

                <span class="kk-chat-main">
                  <b>${esc(f.name)}</b>
                  <small>${esc(f.last || "")}</small>
                </span>

                <span class="kk-chat-side">
                  <small>${esc(f.time || "")}</small>

                  ${f.unread ? `<i>${f.unread}</i>` : ""}
                </span>

              </button>
            `,
            )
            .join("")}

        </div>

        ${kakaoNav("chats")}
      </div>

      <div class="hb" data-a="home"></div>
    </div>
  `;
  }
  function updateKakaoTab() {
    const currentPage = C.querySelector(".kk-page");
    if (!currentPage) {
      render();
      return;
    }

    const temp = document.createElement("div");

    const oldChat = S.kakaoChat;
    S.kakaoChat = null;

    temp.innerHTML = kakao().trim();

    S.kakaoChat = oldChat;

    const nextPage = temp.querySelector(".kk-page");
    if (!nextPage) return;

    const currentHeader = currentPage.querySelector(".kk-header");
    const nextHeader = nextPage.querySelector(".kk-header");

    if (currentHeader && nextHeader) {
      currentHeader.replaceWith(nextHeader);
    }

    const currentScroll = currentPage.querySelector(".kk-scroll");
    const nextScroll = nextPage.querySelector(".kk-scroll");

    if (currentScroll && nextScroll) {
      currentScroll.replaceWith(nextScroll);
    }

    const buttons = currentPage.querySelectorAll(
      '.kk-nav [data-a="kakao-tab"]',
    );

    buttons.forEach((button) => {
      button.classList.toggle("on", button.dataset.tab === S.kakaoTab);
    });
  }
  function gal() {
    const g = (cfg.gallery || []).filter(Boolean);
    return `<div class="ap2">${sb()}<div class="pg"><div class="ih"><b style="font-size:26px">${K("보관함")}</b><span style="color:#0a84ff;font-size:16px">${F.photosN(g.length)}</span></div><div class="sc">${g.length ? `<div class="gr gr4">${g.map((s, i) => `<button data-a="zoom" data-k="g" data-i="${i}"><img src="${esc(U(s))}" alt=""></button>`).join("")}</div><div class="endm">${F.photosTotal(g.length)}</div>` : `<div class="endm">${K("사진이 없어요")}</div>`}</div></div><div class="hb" data-a="home"></div></div>`;
  }
  const safariHref = () => {
    const u = (cfg.safari || {}).url || "";
    return /^https?:/.test(u) ? u : "https://www." + u.replace(/^www\./, "");
  };
  function safari() {
    const sf = cfg.safari || {},
      u = sf.url || "",
      host = u.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0];
    const src = sf.embed + (sf.embed.includes("?") ? "&" : "?") + "hl=" + LANG;
    const no = K("미리보기에서는 사용할 수 없어요");
    return `<div class="ap2 lt sx">${sb()}<div class="cam-sp"></div><div class="sx-page"><iframe class="sx-if" src="${esc(src)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><div class="sx-bar"><button class="sx-url ${S.sfFull ? "full" : ""}" data-a="sx-url"><span class="sx-aa">AA</span><span class="sx-u">${S.sfFull ? esc(u) : `${ic("lock", 11, 2.4)} ${esc(host)}`}</span><span class="sx-rl" data-a="sf-reload">${ic("reload", 16, 2)}</span></button><div class="sx-tb"><button class="off" data-a="toast" data-m="${no}">${ic("back", 24, 2)}</button><button class="off sx-fw" data-a="toast" data-m="${no}">${ic("back", 24, 2)}</button><button data-a="sf-open">${ic("share", 24, 1.9)}</button><button data-a="toast" data-m="${no}">${ic("book", 24, 1.8)}</button><button data-a="toast" data-m="${no}">${ic("tabs", 24, 1.8)}</button></div></div><div class="hb" data-a="home"></div></div>`;
  }
  function camera() {
    const fr = cfg.cameraFrame || {},
      g = (cfg.gallery || []).filter(Boolean),
      last = g[g.length - 1];
    const vid = `<video class="cam-v ${S.camFlip ? "flip" : ""}" src="${esc(U(cfg.cameraVideo))}" playsinline loop preload="auto"></video><button class="cam-tap" data-a="cam-tap" aria-label="play/pause"></button><i class="cam-play">${ic("play", 58, 1.2, "currentColor")}</i><button class="cam-mute" data-a="cam-mute">${ic(S.camMuted ? "mute" : "vol", 20, 2)}</button><i class="cam-flash"></i>`;
    if (!fr.top || !fr.bottom)
      return `<div class="ap2 cam">${sb()}${vid}<div class="hb" data-a="home"></div></div>`;
    return `<div class="ap2 cam framed">${sb()}<div class="cam-sp"></div><img class="cam-bar" src="${esc(U(fr.top))}" alt=""><div class="cam-vf">${vid}</div><div class="cam-bb"><img class="cam-bar" src="${esc(U(fr.bottom))}" alt="">${S.camLock ? `<button class="cam-thumb" data-a="unlock"></button>` : `<button class="cam-thumb" data-a="gal">${last ? `<img src="${esc(U(last))}" alt="">` : ""}</button>`}<button class="cam-shut" data-a="cam-shut" aria-label="shutter"></button><button class="cam-flip" data-a="cam-flip" aria-label="flip"></button></div><div class="hb" data-a="home"></div></div>`;
  }
  function camSync() {
    const v = C.querySelector(".cam-v"),
      w = C.querySelector(".cam"),
      m = C.querySelector(".cam-mute");
    if (!v) return;
    if (w) w.classList.toggle("paused", v.paused);
    if (m) m.innerHTML = ic(v.muted ? "mute" : "vol", 20, 2);
  }
  function camPlay() {
    const v = C.querySelector(".cam-v");
    if (!v) return;
    v.muted = !!S.camMuted;
    v.onplay = v.onpause = v.onvolumechange = camSync;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(camSync);
    });
  }
  function settings() {
    return `<div class="ap2 lt" style="background:#f2f2f7">${sb()}<div class="pg"><div class="ih"><span></span><span></span></div><div class="sc" style="padding:0 16px"><div style="font-size:32px;font-weight:700;margin:6px 0 16px">${K("설정")}</div><div class="set-h">${K("언어")}</div><div class="set-g">${LANGS.map((l) => `<button data-a="set-lang" data-l="${l}"><span>${LANG_NAME[l]}</span>${LANG === l ? `<i>${ic("check", 20, 2.6)}</i>` : ""}</button>`).join("")}</div></div></div><div class="hb" data-a="home" style="filter:invert(1)"></div></div>`;
  }
  function memo() {
    const ms = memosList(),
      i = S.mm;
    if (i != null && ms[i]) {
      const m = ms[i];
      return `<div class="ap2 lt">${sb()}<div class="pg"><div class="ih"><button data-a="mback" style="color:#d9a400;font-size:17px;display:flex;align-items:center">${ic("back", 24, 2.2)}${K("메모")}</button><button data-a="mdel" data-i="${i}" style="color:#d9a400;font-size:16px">${K("삭제")}</button></div><div class="sc" style="padding:6px 18px"><input id="mt" value="${esc(m.title)}" placeholder="${K("제목")}" style="font-size:24px;font-weight:700;width:100%;padding:6px 0"><textarea id="mb" placeholder="${K("내용을 입력하세요")}" style="width:100%;min-height:520px;font-size:17px;line-height:1.45;resize:none">${esc(m.body)}</textarea></div></div><div class="hb" data-a="home" style="filter:invert(1)"></div></div>`;
    }
    return `<div class="ap2 lt" style="background:#f2f2f7">${sb()}<div class="pg"><div class="ih"><span></span><span style="color:#d9a400;font-size:15px">${F.memosN(ms.length)}</span></div><div class="sc" style="padding:0 16px"><div style="font-size:32px;font-weight:700;margin:6px 0 12px">${K("메모")}</div><div style="background:#fff;border-radius:12px;overflow:hidden">${ms.map((m, k) => `<button data-a="mopen" data-i="${k}" style="display:block;width:100%;text-align:left;padding:10px 16px;border-bottom:.5px solid #e5e5ea;color:#111"><b style="font-size:16px;display:block">${esc(m.title || K("새로운 메모"))}</b><span style="font-size:14px;color:#8e8e93">${esc(m.date || KT("오늘"))} ${esc((m.body || K("추가 텍스트 없음")).slice(0, 24))}</span></button>`).join("")}</div></div><div style="display:flex;justify-content:flex-end;padding:8px 18px calc(var(--bot) + 6px)"><button data-a="mnew" style="color:#d9a400">${ic("edit", 28, 1.8)}</button></div></div><div class="hb" data-a="home" style="filter:invert(1)"></div></div>`;
  }
  const phCfg = () => cfg.phone || {};
  const phWho = (id) => (phCfg().contacts || []).find((c) => c.id === id) || { name: id };
  const phGroups = () => {
    const gs = [];
    (phCfg().recents || []).forEach((r) => {
      const g = gs[gs.length - 1];
      if (g && g.id === r.id && g.day === r.day && g.type === r.type) g.items.push(r);
      else gs.push({ id: r.id, day: r.day, type: r.type, items: [r] });
    });
    return gs;
  };
  const phMissN = () =>
    S.phSeen ? 0 : (phCfg().recents || []).filter((r) => r.type === "missed" && r.day === "오늘").length;
  const phDay = (d) => (/요일$/.test(d) ? K(d) : KT(d));
  const phWhen = (g) => (g.day === "오늘" ? KT(g.items[0].time) : phDay(g.day));
  const phDur = (t) => {
    const h = Math.floor(t / 3600),
      m = Math.floor((t % 3600) / 60),
      x = t % 60;
    const u = { ko: ["시간", "분", "초", ""], th: [" ชั่วโมง", " นาที", " วินาที", " "], en: [" hr", " min", " sec", " "] }[LANG] || ["h", "m", "s", " "];
    const j = (a, ua, b, ub) => (a ? a + ua + (b ? " " + b + ub : "") : b + ub);
    return h ? j(h, u[0], m, u[1]) : j(m, u[1], x, u[2]);
  };
  const phType = (r) =>
    K(r.type === "missed" ? "부재중 전화" : r.type === "out" ? (r.dur ? "발신 전화" : "취소된 전화") : "수신 전화");
  const PH = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>',
    callout:
      '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/><path fill="none" d="M14.5 3.5h6v6M20.5 3.5l-6.5 6.5"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    keypad:
      '<circle cx="6" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="18" cy="5" r="1.6"/><circle cx="6" cy="11" r="1.6"/><circle cx="12" cy="11" r="1.6"/><circle cx="18" cy="11" r="1.6"/><circle cx="6" cy="17" r="1.6"/><circle cx="12" cy="17" r="1.6"/><circle cx="18" cy="17" r="1.6"/><circle cx="12" cy="22" r="1.4"/>',
    vm: '<circle cx="6.5" cy="12" r="3.8"/><circle cx="17.5" cy="12" r="3.8"/><path d="M6.5 15.8h11"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  };
  const phIc = (n, sz, f) =>
    `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="${f || "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${PH[n] || P[n]}</svg>`;
  function phone() {
    const gs = phGroups(),
      g = S.phG != null ? gs[S.phG] : null,
      na = K("미리보기에서는 사용할 수 없어요");
    if (g) {
      const w = phWho(g.id),
        nm = L(w.name) || "?";
      const acts = [
        ["comment", "메시지버튼", "none"],
        ["phone", "전화버튼", "currentColor"],
        ["video", "영상", "none"],
        ["mail", "메일", "none"],
      ];
      return `<div class="ap2 tel">${sb()}<div class="pg">
        <div class="tel-dh"><button data-a="ph-back">${ic("back", 26, 2.2)}<span>${K("최근 통화")}</span></button><button data-a="toast" data-m="${na}">${K("편집")}</button></div>
        <div class="sc">
          <div class="tel-hero">${w.avatar ? `<img class="tel-av" src="${esc(U(w.avatar))}" alt="">` : `<span class="tel-av">${esc(nm[0])}</span>`}<b>${esc(nm)}</b></div>
          <div class="tel-acts">${acts.map(([i, t, f]) => `<button data-a="toast" data-m="${na}">${phIc(i, 22, f)}<span>${K(t)}</span></button>`).join("")}</div>
          <div class="tel-card"><div class="tel-cd">${esc(phDay(g.day))}</div>${g.items
            .map(
              (r) =>
                `<div class="tel-cr"><span>${esc(KT(r.time))}</span><span><b class="${r.type === "missed" ? "miss" : ""}">${phType(r)}</b>${r.dur ? `<small>${phDur(r.dur)}</small>` : ""}</span></div>`,
            )
            .join("")}</div>
          ${w.number ? `<div class="tel-card tel-num"><small>${K("휴대전화")}</small><span>${esc(w.number)}</span></div>` : ""}
          <div class="tel-card tel-links">${["메시지 보내기", "연락처 공유", "즐겨찾기에 추가"].map((t) => `<button data-a="toast" data-m="${na}">${K(t)}</button>`).join("")}</div>
        </div></div><div class="hb" data-a="home"></div></div>`;
    }
    const f = S.phF || "all",
      list = gs.map((x, i) => [x, i]).filter(([x]) => f !== "missed" || x.type === "missed");
    const tabs = [
      ["star", "즐겨찾기", "none"],
      ["clock", "최근 통화", "none"],
      ["user", "연락처", "none"],
      ["keypad", "키패드", "currentColor"],
      ["vm", "음성 사서함", "none"],
    ];
    return `<div class="ap2 tel">${sb()}<div class="pg">
      <div class="tel-top"><button data-a="toast" data-m="${na}">${K("편집")}</button><div class="tel-seg">${["all", "missed"].map((k) => `<button class="${f === k ? "on" : ""}" data-a="ph-filter" data-f="${k}">${K(k === "all" ? "전체" : "부재중")}</button>`).join("")}</div><span></span></div>
      <div class="sc"><div class="tel-h1">${K("최근 통화")}</div><div class="tel-list">${
        list
          .map(([x, i]) => {
            const nm = L(phWho(x.id).name);
            return `<button class="tel-row" data-a="ph-info" data-g="${i}"><span class="tel-oi">${x.type === "out" ? phIc("callout", 14, "currentColor") : ""}</span><span class="tel-body"><span class="tel-mid"><b class="${x.type === "missed" ? "miss" : ""}">${esc(nm)}${x.items.length > 1 ? ` (${x.items.length})` : ""}</b><small>${K(phWho(x.id).label || "휴대전화")}</small></span><span class="tel-when">${esc(phWhen(x))}</span><span class="tel-i">${phIc("info", 23)}</span></span></button>`;
          })
          .join("") || `<div class="endm">${K("부재중 전화 없음")}</div>`
      }</div></div>
      <div class="tel-tabs">${tabs.map(([i, t, fl]) => (i === "clock" ? `<span class="on">${phIc(i, 27, fl)}<small>${K(t)}</small></span>` : `<button data-a="toast" data-m="${na}">${phIc(i, 27, fl)}<small>${K(t)}</small></button>`)).join("")}</div>
    </div><div class="hb" data-a="home"></div></div>`;
  }
  function sms() {
    const cs = cfg.sms || [],
      c = cs.find((x) => x.id === S.smo);
    if (c) {
      const ms = smsMsgs(c);
      return `<div class="ap2">${sb()}<div class="pg chp"><div class="chh" style="justify-content:space-between"><button data-a="sback" style="color:#0a84ff;width:60px">${ic("back", 28, 2)}</button><div style="text-align:center;font-size:13px"><span class="smav">${esc((L(c.name) || "?")[0])}</span><br>${esc(L(c.name))}</div><span style="width:60px"></span></div><div class="sc cs"><div class="ts">${esc(KT(c.date || "오늘"))} ${esc(KT(c.time) || (ampm() + " " + clk()).trim())}</div>${ms.map((m) => `<div class="row ${m.f}"><div class="b2 ${m.f}">${esc(m.t)}</div></div>`).join("")}${S.smty === c.id ? '<div class="row them"><div class="ty"><i></i><i></i><i></i></div></div>' : ""}</div><form class="cmp" id="sf2" autocomplete="off"><input id="si" placeholder="${K("문자 메시지")}" style="padding-left:10px"><button type="submit" class="snd" style="display:block">${K("보내기")}</button></form></div><div class="hb" data-a="home"></div></div>`;
    }
    return `<div class="ap2">${sb()}<div class="pg"><div class="ih"><span></span><span></span></div><div class="sc"><div style="font-size:32px;font-weight:700;padding:2px 16px 10px">${K("메시지")}</div>${
      cs
        .map((c) => {
          const ms = smsMsgs(c),
            l = ms[ms.length - 1] || { t: "" };
          return `<button class="dr" data-a="sopen" data-id="${c.id}"><span class="smav lg">${esc((L(c.name) || "?")[0])}</span><span class="dc"><span class="dn">${esc(L(c.name))}</span><span class="dl">${esc(l.t)}</span></span><span style="font-size:13px;color:#8e8e93">${(S.sx[c.id] || []).length ? KT("방금") : esc(KT(c.date || "오늘"))}</span></button>`;
        })
        .join("") || `<div class="endm">${K("대화가 없어요")}</div>`
    }</div></div><div class="hb" data-a="home"></div></div>`;
  }
  function smsSend(id, t) {
    const c = cfg.sms.find((x) => x.id === id);
    if (!c) return;
    (S.sx[id] = S.sx[id] || []).push({ f: "mine", t });
    render();
    const rs = parseThread(L(c.reply));
    if (!rs.length) return;
    const r = rs[(S.sri[id] || 0) % rs.length];
    S.sri[id] = (S.sri[id] || 0) + 1;
    setTimeout(() => {
      S.smty = id;
      render();
    }, 800);
    setTimeout(
      () => {
        S.smty = null;
        S.sx[id].push({ f: "them", t: r.t });
        render();
      },
      1800 + Math.min(2400, r.t.length * 70),
    );
  }
  function gp() {
    return (+cfg.autoSec || 8) * 1000;
  }
  function arrive(a, t) {
    if (!a) return;

    (S.extra[a.id] = S.extra[a.id] || []).push({
      f: "them",
      t,
    });

    S.bump[a.id] = Date.now();

    const v = view();

    const here =
      S.screen === "ig" && v.t === "chat" && v.id === a.id && !S.story;

    S.unr[a.id] = !here;

    if (here) {
      render();
      return;
    }

    banner(a, t);

    try {
      navigator.vibrate && navigator.vibrate(120);
    } catch (e) {}
  }
  function adv(id, d0) {
    const q = S.sc[id];
    if (!q) return;
    let d = d0,
      fi = 1;
    while (q.length && q[0].f === "them") {
      const t = q.shift().t;
      if (!fi) d += gp();
      fi = 0;
      setTimeout(() => arrive(A(id), t), d);
    }
    if (q.length && q[0].f === "mine") {
      const t = q.shift().t;
      if (!fi) d += 600;
      setTimeout(() => {
        S.pre[id] = t;

        const v = view();

        const here =
          S.screen === "ig" && v.t === "chat" && v.id === id && !S.story;

        if (here) {
          render();
        }
      }, d + 300);
    }
  }
  function startAuto() {
    if (S.auto) return;
    S.auto = true;
    IG().forEach((a, i) => {
      const q = parseThread(L(a.autoDm));
      if (!q.length) return;
      S.sc[a.id] = q;
      adv(a.id, gp() + i * 600);
    });
  }
  function render() {
    S.stack = S.stack.filter(
      (v) =>
        !v.id || (A(v.id) && (v.t !== "post" || (A(v.id).posts || [])[v.pi])),
    );
    if (S.story) {
      const a = A(S.story.id);
      if (!a || !(a.stories || [])[S.story.i]) S.story = null;
    }
    root.style.setProperty("--pf", cfg.font || "");
    const ae = document.activeElement,
      keep =
        ae && root.contains(ae) && ae.id ? { id: ae.id, v: ae.value } : null;
    const key =
      S.screen +
      "|" +
      S.tab +
      "|" +
      JSON.stringify(S.stack) +
      "|" +
      (S.story ? S.story.id + S.story.i : "") +
      (S.screen === "phone" ? "|" + S.phG : "");
    const old = C.querySelector(".sc");
    if (old) S.scr[S.lastKey] = old.scrollTop;
    C.innerHTML =
      S.screen === "lock"
        ? lock()
        : S.screen === "pass"
          ? pass()
          : S.screen === "home"
            ? home()
            : S.screen === "kakao"
              ? kakao()
              : S.screen === "gal"
                ? gal()
                : S.screen === "memo"
                  ? memo()
                  : S.screen === "settings"
                    ? settings()
                  : S.screen === "camera"
                    ? camera()
                  : S.screen === "safari"
                    ? safari()
                  : S.screen === "sms"
                    ? sms()
                  : S.screen === "phone"
                    ? phone()
                    : igRoot();
    if (S.zoom)
      C.insertAdjacentHTML(
        "beforeend",
        '<div class="zm" data-a="zclose"><img src="' +
          esc(U(S.zoom)) +
          '" alt=""></div>',
      );
    const mb = C.querySelector("#mb");
    if (mb) {
      const fit = () => {
        mb.style.height = "auto";
        mb.style.height = Math.max(520, mb.scrollHeight + 4) + "px";
      };
      fit();
      mb.addEventListener("input", fit);
    }
    const sc = C.querySelector(".sc");
    if (sc) {
      if (
        (S.screen === "ig" && view().t === "chat" && !S.story) ||
        (S.screen === "sms" && S.smo)
      )
        sc.scrollTop = sc.scrollHeight;
      else sc.scrollTop = S.scr[key] || 0;
    }
    S.lastKey = key;
    S.anim = false;
    tint();
    if (keep) {
      const el = root.querySelector("#" + keep.id);
      if (el) {
        el.value =
          keep.v ||
          (keep.id === "ci" && view().id ? S.pre[view().id] || "" : "");
        el.focus();
        try {
          el.setSelectionRange(keep.v.length, keep.v.length);
        } catch (e) {}
        syncCmp();
      }
    }
  }
  function tint() {
    const sc = C.querySelector(".cs");
    if (!sc) return;
    const h = sc.clientHeight || 1,
      st = sc.scrollTop;
    sc.querySelectorAll(".bb.mine").forEach((b) => {
      const r = Math.max(0, Math.min(1, (b.offsetTop - st) / h)),
        c = (x, z) => Math.round(x + (z - x) * r);
      b.style.background =
        "rgb(" + c(196, 92) + "," + c(32, 76) + "," + c(210, 245) + ")";
    });
  }
  function syncCmp() {
    const f = C.querySelector("#cf"),
      i = C.querySelector("#ci");
    if (f && i) f.classList.toggle("has", i.value.length > 0);
  }


  let homeSwipeStartY = null;
  let homeSwipeActive = false;

  root.addEventListener("pointerdown", (e) => {
    const hb = e.target.closest(".hb");
    if (!hb) return;

    if (S.screen === "lock") return;

    homeSwipeStartY = e.clientY;
    homeSwipeActive = true;

    try {
      hb.setPointerCapture(e.pointerId);
    } catch (err) {}
  });

  root.addEventListener("pointermove", (e) => {
    if (!homeSwipeActive || homeSwipeStartY === null) return;

    const distance = homeSwipeStartY - e.clientY;

    if (distance <= 0) return;

    if (S.screen === "home") return;

    const current = C.firstElementChild;
    if (!current) return;

    const move = Math.min(distance * 0.25, 45);
    const scale = Math.max(0.94, 1 - distance / 1800);

    current.style.transition = "none";
    current.style.transform = `translateY(${-move}px) scale(${scale})`;

    current.style.transformOrigin = "center bottom";
  });

  root.addEventListener("pointerup", (e) => {
    if (!homeSwipeActive || homeSwipeStartY === null) return;

    const distance = homeSwipeStartY - e.clientY;

    homeSwipeActive = false;
    homeSwipeStartY = null;

    if (distance > 50) {
      if (S.screen === "pass") return;

      if (S.screen === "home") return;

      const current = C.firstElementChild;

      if (current) {
        current.style.transition =
          "transform .2s cubic-bezier(.32,.72,0,1), opacity .2s";

        current.style.transform = "translateY(-70px) scale(.9)";

        current.style.opacity = "0";
      }

      setTimeout(() => {
        if (S.screen === "lock" || S.screen === "pass") return;
        if (S.camLock) {
          S.camLock = false;
          S.screen = "lock";
          render();
          return;
        }
        S.screen = "home";
        S.story = null;
        S.stack = [];

        render();
      }, 180);

      return;
    }

    const current = C.firstElementChild;

    if (current) {
      current.style.transition = "transform .2s cubic-bezier(.32,.72,0,1)";

      current.style.transform = "translateY(0) scale(1)";

      current.style.opacity = "1";
    }
  });

  root.addEventListener("pointercancel", () => {
    homeSwipeActive = false;
    homeSwipeStartY = null;

    const current = C.firstElementChild;

    if (current) {
      current.style.transition = "transform .2s";
      current.style.transform = "";
      current.style.opacity = "";
    }
  });
  function toast(m) {
    const t = document.createElement("div");
    t.className = "tt";
    t.textContent = m;
    TL.appendChild(t);
    setTimeout(() => t.remove(), 1900);
  }
  function banner(a, t) {
    const el = document.createElement("div");
    el.className = "bn";
    el.dataset.a = "chat";
    el.dataset.id = a.id;
    el.innerHTML = `<span class="n-ic">${ic("ig", 22, 2)}</span><span class="n-tx"><b>${esc(a.username)}</b><span>${esc(t)}</span></span><small>${K("지금")}</small>`;
    TL.appendChild(el);
    setTimeout(() => el.classList.add("out"), 3400);
    setTimeout(() => el.remove(), 3900);
  }
  function likeDom(k) {
    const lk = !!S.liked[k];
    C.querySelectorAll('[data-a=like][data-k="' + k + '"]').forEach((b) => {
      b.classList.toggle("lk", lk);
      const s = b.querySelector("svg");
      if (s) s.setAttribute("fill", lk ? "currentColor" : "none");
      const p = b.closest(".post"),
        el = p && p.querySelector(".lkc");
      if (el)
        el.textContent = F.likes(
          ((+el.dataset.n || 0) + (lk ? 1 : 0)).toLocaleString(LOCALE[LANG]),
        );
    });
  }
  function openStory(id, queue) {
    const a = A(id);
    if (!a || !hasSt(a)) {
      toast(K("스토리가 없어요"));
      return;
    }
    S.seen[id] = true;
    S.sl = false;
    const q = queue || [id];
    S.story = { id, i: 0, q, qi: Math.max(0, q.indexOf(id)) };
    render();
  }
  function snext() {
    const s = S.story;
    if (!s) return;
    const a = A(s.id);
    if (s.i < a.stories.length - 1) {
      s.i++;
      render();
      return;
    }
    const nx = s.q[s.qi + 1];
    if (nx && A(nx) && hasSt(A(nx))) {
      S.seen[nx] = true;
      S.sl = false;
      S.story = { id: nx, i: 0, q: s.q, qi: s.qi + 1 };
      render();
    } else {
      S.story = null;
      render();
    }
  }
  function sprev() {
    const s = S.story;
    if (!s) return;
    if (s.i > 0) {
      s.i--;
      render();
      return;
    }
    const pv = s.q[s.qi - 1];
    if (pv && A(pv) && hasSt(A(pv))) {
      S.story = { id: pv, i: 0, q: s.q, qi: s.qi - 1 };
      render();
    } else render();
  }
  function openChat(id) {
    S.screen = "ig";
    S.story = null;
    S.unr[id] = false;
    if (!S.stack.length) S.tab = "dm";
    if (view().t === "chat") S.stack.pop();
    S.stack.push({ t: "chat", id });
    render();
  }
  function send(id, text, extra, quiet) {
    const a = A(id);
    (S.extra[id] = S.extra[id] || []).push(
      Object.assign({ f: "mine", t: text }, extra || {}),
    );
    S.bump[id] = Date.now();
    S.unr[id] = false;
    if (!quiet) render();
    if (S.pre[id] !== undefined) {
      delete S.pre[id];
      adv(id, 1500);
      return;
    }
    if (S.sc[id] && S.sc[id].length) return;
    const rs = parseThread(L(a.replyText));
    if (!rs.length) return;
    const r = rs[(S.ri[id] || 0) % rs.length];
    S.ri[id] = (S.ri[id] || 0) + 1;
    setTimeout(() => {
      S.typing = id;
      if (!S.story) render();
    }, 900);
    setTimeout(
      () => {
        S.typing = null;
        (S.extra[id] = S.extra[id] || []).push({ f: "them", t: r.t });
        S.bump[id] = Date.now();
        const v = view(),
          here = S.screen === "ig" && v.t === "chat" && v.id === id && !S.story;
        S.unr[id] = !here;
        if (!S.story) render();
        if (!here && S.screen !== "lock" && S.screen !== "pass") banner(a, r.t);
      },
      900 + Math.min(2600, 800 + r.t.length * 70),
    );
  }
  function pop(pi) {
    const h = document.createElement("span");
    h.className = "bigh";
    h.innerHTML = ic("heart", 92, 1.5, "#fff");
    pi.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }

  let dragS = null,
    dragEat = false;
  const canScroll = (el, ax) => {
    const st = getComputedStyle(el);
    return ax === "y"
      ? /(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight + 1
      : /(auto|scroll)/.test(st.overflowX) && el.scrollWidth > el.clientWidth + 1;
  };
  const scroller = (t, ax) => {
    for (let el = t; el && el !== root; el = el.parentElement) if (canScroll(el, ax)) return el;
    return null;
  };
  root.addEventListener("dragstart", (e) => e.preventDefault());
  root.addEventListener("pointerdown", (e) => {
    dragEat = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (e.target.closest("input, textarea, .hb, iframe, video")) return;
    dragS = { t: e.target, x: e.clientX, y: e.clientY, el: null, ax: null, id: e.pointerId };
  });
  window.addEventListener("pointermove", (e) => {
    const d = dragS;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (!d.el) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.ax = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      d.el = scroller(d.t, d.ax);
      if (!d.el) return void (dragS = null);
      const r = d.el.getBoundingClientRect();
      d.k = d.ax === "y" ? r.height / d.el.offsetHeight || 1 : r.width / d.el.offsetWidth || 1;
      d.s0 = d.ax === "y" ? d.el.scrollTop : d.el.scrollLeft;
      d.snap = d.el.style.scrollSnapType;
      d.el.style.scrollSnapType = "none";
      d.el.style.scrollBehavior = "auto";
    }
    if (d.ax === "y") d.el.scrollTop = d.s0 - dy / d.k;
    else d.el.scrollLeft = d.s0 - dx / d.k;
  });
  window.addEventListener("pointerup", () => {
    const d = dragS;
    dragS = null;
    if (!d || !d.el) return;
    dragEat = true;
    const el = d.el;
    el.style.scrollSnapType = d.snap;
    if (d.ax === "x" && getComputedStyle(el).scrollSnapType.includes("x")) {
      const w = el.clientWidth,
        i = Math.round(el.scrollLeft / w);
      el.scrollTo({ left: i * w, behavior: "smooth" });
    }
    el.style.scrollBehavior = "";
    el.dispatchEvent(new Event("scroll"));
  });
  root.addEventListener(
    "click",
    (e) => {
      if (!dragEat) return;
      dragEat = false;
      e.stopPropagation();
      e.preventDefault();
    },
    true,
  );
  root.addEventListener("click", (e) => {
    const pi = e.target.closest(".pimg");
    if (pi) {
      const k = pi.dataset.k,
        now = Date.now();
      if (S.taps[k] && now - S.taps[k] < 330) {
        S.taps[k] = 0;
        S.liked[k] = 1;
        likeDom(k);
        pop(pi);
      } else S.taps[k] = now;
      return;
    }
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const a = b.dataset.a,
      d = b.dataset;
    if ((a === "snext" || a === "sprev") && Date.now() - S.hold > 260) return;
    if (a === "unlock") {
      S.camLock = false;
      S.screen = "pass";
      S.pin = "";
      render();
    } else if (a === "kakao-open") {
      const bn = e.target.closest(".kk-bn");
      if (bn) bn.remove();
      if (S.screen === "lock" || S.screen === "pass") {
        S.goKakao = d.id;
        S.screen = "pass";
        S.pin = "";
        render();
      } else openKakaoChat(d.id);
    } else if (a === "key") {
      const L = Math.max(1, String(cfg.passcode || "0000").length);
      if (S.pin.length < L) S.pin += d.k;
      render();
      if (S.pin.length === L)
        setTimeout(() => {
          if (S.pin === String(cfg.passcode || "0000")) {
            S.screen = "home";
            S.pin = "";
            const go = S.goKakao;
            S.goKakao = null;
            if (go) openKakaoChat(go);
            else render();
            startAuto();
            setTimeout(kakaoBanner, 1500);
          } else {
            S.pin = "";
            S.shake = true;
            render();
            setTimeout(() => {
              S.shake = false;
            }, 600);
          }
        }, 140);
    } else if (a === "del") {
      S.pin = S.pin.slice(0, -1);
      render();
    } else if (a === "cancel") {
      S.screen = "lock";
      S.pin = "";
      render();
    } else if (a === "app") {
      S.screen = "ig";
      S.anim = true;
      render();
    } else if (a === "camera") {
      S.camLock = S.screen === "lock";
      S.screen = "camera";
      render();
      camPlay();
    } else if (a === "safari") {
      S.screen = "safari";
      S.sfFull = false;
      render();
    } else if (a === "sf-reload") {
      e.stopPropagation();
      const f = C.querySelector(".sx-if");
      if (f) f.src = f.src;
    } else if (a === "sx-url") {
      S.sfFull = !S.sfFull;
      const b = C.querySelector(".sx-url");
      if (b) {
        const t = document.createElement("div");
        t.innerHTML = safari();
        b.replaceWith(t.querySelector(".sx-url"));
      }
    } else if (a === "sf-open") {
      window.open(safariHref(), "_blank", "noopener");
    } else if (a === "cam-shut") {
      const f = C.querySelector(".cam-flash"),
        v = C.querySelector(".cam-v");
      if (f) {
        f.classList.remove("on");
        void f.offsetWidth;
        f.classList.add("on");
      }
      if (v) v.paused ? v.play().catch(() => {}) : v.pause();
    } else if (a === "cam-flip") {
      S.camFlip = !S.camFlip;
      const v = C.querySelector(".cam-v");
      if (v) v.classList.toggle("flip", S.camFlip);
    } else if (a === "cam-tap") {
      const v = C.querySelector(".cam-v");
      if (v) v.paused ? v.play().catch(() => {}) : v.pause();
    } else if (a === "cam-mute") {
      const v = C.querySelector(".cam-v");
      if (v) {
        v.muted = !v.muted;
        S.camMuted = v.muted;
        if (v.paused) v.play().catch(() => {});
      }
    } else if (a === "home") {
      if (S.screen === "lock" || S.screen === "pass") return;
      if (S.camLock) {
        S.camLock = false;
        S.screen = "lock";
        render();
        return;
      }
      S.screen = "home";
      S.story = null;
      render();
    } else if (a === "toast") toast(d.m || K("미리보기에서는 사용할 수 없어요"));
    else if (a === "tab") {
      S.tab = d.t;
      S.stack = [];
      S.q = "";
      render();
    } else if (a === "dm") {
      S.tab = "dm";
      S.stack = [];
      S.story = null;
      render();
    } else if (a === "chat") openChat(d.id);
    else if (a === "profile") {
      const v = view();
      if (!(v.t === "profile" && v.id === d.id)) {
        S.stack.push({ t: "profile", id: d.id });
        render();
      }
    } else if (a === "post") {
      S.stack.push({ t: "post", id: d.id, pi: +d.pi });
      render();
    } else if (a === "back") {
      S.stack.pop();
      render();
    } else if (a === "story") {
      if (d.tray) {
        const ord = IG()
          .filter(hasSt)
          .sort((x, y) => (S.seen[x.id] ? 1 : 0) - (S.seen[y.id] ? 1 : 0))
          .map((x) => x.id);
        openStory(d.id, ord.slice(ord.indexOf(d.id)));
      } else openStory(d.id, [d.id]);
    } else if (a === "snext") snext();
    else if (a === "sprev") sprev();
    else if (a === "sclose") {
      S.story = null;
      render();
    } else if (a === "slike") {
      S.sl = !S.sl;
      b.classList.toggle("on", S.sl);
    } else if (a === "like") {
      S.liked[d.k] = !S.liked[d.k];
      likeDom(d.k);
    } else if (a === "save") {
      S.saved[d.k] = !S.saved[d.k];
      const s = b.querySelector("svg");
      if (s) s.setAttribute("fill", S.saved[d.k] ? "currentColor" : "none");
      if (S.saved[d.k]) toast(K("저장됨"));
    } else if (a === "cmt") {
      S.stack.push({ t: "cmt", id: d.id, pi: +d.pi });
      render();
    } else if (a === "lang-cycle" || a === "set-lang") {
      setLangSaved(a === "set-lang" ? d.l : LANGS[(LANGS.indexOf(LANG) + 1) % LANGS.length]);
      S.mem = null;
      render();
    } else if (a === "phone") {
      S.screen = "phone";
      S.phG = null;
      S.phSeen = true;
      render();
    } else if (a === "ph-filter") {
      S.phF = d.f;
      render();
    } else if (a === "ph-info") {
      S.phG = +d.g;
      render();
    } else if (a === "ph-back") {
      S.phG = null;
      render();
    } else if (a === "gal" || a === "memo" || a === "sms" || a === "settings") {
      S.screen = a;
      S.mm = null;
      S.smo = null;
      render();
    } else if (a === "kk-zoom") {
      C.insertAdjacentHTML("beforeend", `<div class="zm" data-a="kk-zclose"><img src="${esc(U(d.src))}" alt=""></div>`);
    } else if (a === "kk-zclose") {
      b.remove();
    } else if (a === "zoom") {
      S.zoom = (d.k === "x" ? cfg.explore : cfg.gallery)[+d.i];
      render();
    } else if (a === "zclose") {
      S.zoom = null;
      render();
    } else if (a === "mopen") {
      S.mm = +d.i;
      render();
    } else if (a === "mback") {
      S.mm = null;
      render();
    } else if (a === "mnew") {
      memosList().unshift({ title: "", body: "", date: KT("오늘") });
      S.mm = 0;
      render();
    } else if (a === "mdel") {
      memosList().splice(+d.i, 1);
      S.mm = null;
      render();
    } else if (a === "sopen") {
      S.smo = d.id;
      render();
    } else if (a === "sback") {
      S.smo = null;
      render();
    } else if (a === "follow") {
      S.fol[d.id] = !(S.fol[d.id] === undefined ? true : S.fol[d.id]);
      render();
    } else if (a === "kakao") {
      S.screen = "kakao";
      S.kakaoTab = "friends";
      S.kakaoChat = null;
      render();
    } else if (a === "kakao-tab") {
      const nextTab = d.tab || "friends";

      if (S.kakaoTab === nextTab) return;

      S.kakaoTab = nextTab;
      S.kakaoChat = null;

      updateKakaoTab();
    } else if (a === "kakao-chat") {
      kakaoOpenChat(d.id);
    } else if (a === "kakao-back") {
      S.kakaoChat = null;
      S.kakaoTab = "chats";
      render();
    }
  });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.id === "cf") {
      const i = f.querySelector("#ci"),
        v = i.value.trim();
      if (!v) return;
      i.value = "";
      send(view().id, v);
    } else if (f.id === "mf") {
      const i = f.querySelector("#mi"),
        v = i.value.trim();
      if (!v) return;
      const w = view(),
        k = w.id + ":" + w.pi;
      (S.cm[k] = S.cm[k] || []).push({ u: cfg.me.username, t: v, n: 1 });
      i.value = "";
      render();
    } else if (f.id === "kakaoForm") {
      const i = f.querySelector("#kakaoInput"),
        v = i.value.trim();
      if (!v || !S.kakaoChat || !kkCanSend(S.kakaoChat)) return;
      (S.kakaoMsgs[S.kakaoChat] = S.kakaoMsgs[S.kakaoChat] || []).push({
        from: "me",
        text: v,
        time: koNow(),
      });
      i.value = "";
      render();
      const ks = C.querySelector(".kk-room-scroll");
      if (ks) ks.scrollTop = ks.scrollHeight;
      const kid = S.kakaoChat,
        kf = kakaoCfgFriend(kid),
        rs = kf.autoReply || [],
        ps = kf.autoPhotos || [];
      if ((rs.length || ps.length) && !(S.kakaoQ[kid] || []).some((m) => m.from === "them")) {
        if (ps.length) {
          const prev = S.kakaoPic[kid];
          let img = ps[Math.floor(Math.random() * ps.length)];
          if (ps.length > 1) while (img === prev) img = ps[Math.floor(Math.random() * ps.length)];
          S.kakaoPic[kid] = img;
          kkPlay(kid, [{ from: "them", img }]);
        } else {
          const n = S.kakaoRi[kid] || 0;
          S.kakaoRi[kid] = n + 1;
          kkPlay(kid, [{ from: "them", text: rs[Math.min(n, rs.length - 1)] }]);
        }
      }
    } else if (f.id === "sf2") {
      const i = f.querySelector("#si"),
        v = i.value.trim();
      if (!v) return;
      i.value = "";
      smsSend(S.smo, v);
    } else if (f.id === "sf") {
      const i = f.querySelector("#sin"),
        v = i.value.trim();
      if (!v) return;
      i.value = "";
      const a = A(S.story.id);
      send(S.story.id, v, { reply: 1, img: a.stories[S.story.i] }, true);
      toast(K("전송했어요"));
    }
  });
  root.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "ci") syncCmp();
    else if (t.id === "q") {
      S.q = t.value;
      render();
    } else if (t.id === "mt") {
      const m = memosList()[S.mm];
      if (m) m.title = t.value;
    } else if (t.id === "mb") {
      const m = memosList()[S.mm];
      if (m) m.body = t.value;
    } else if (t.id === "dq") {
      const q = t.value.trim().toLowerCase();
      root.querySelectorAll(".dr").forEach((r) => {
        r.style.display = (r.dataset.s || "").includes(q) ? "" : "none";
      });
    }
  });
  root.addEventListener("focusin", (e) => {
    if (e.target.id === "sin") {
      const s = root.querySelector("#sv");
      if (s) s.classList.add("paused");
    }
  });
  root.addEventListener("focusout", (e) => {
    if (e.target.id === "sin") {
      const s = root.querySelector("#sv");
      if (s) s.classList.remove("paused");
    }
  });
  let y0 = 0;
  root.addEventListener("pointerdown", (e) => {
    y0 = e.clientY;
    if (e.target.closest(".sz")) {
      S.hold = Date.now();
      const s = root.querySelector("#sv");
      if (s) s.classList.add("paused");
    }
  });
  const rel = (e) => {
    const s = root.querySelector("#sv");
    if (s && !(document.activeElement && document.activeElement.id === "sin"))
      s.classList.remove("paused");
    if (S.screen === "lock" && y0 - e.clientY > 50) {
      S.screen = "pass";
      S.pin = "";
      render();
    }
    if (S.story && e.clientY - y0 > 110) {
      S.story = null;
      render();
    }
  };
  root.addEventListener("pointerup", rel);
  root.addEventListener("pointercancel", rel);
  root.addEventListener("animationend", (e) => {
    if (e.animationName === "barf" && S.story) snext();
  });
  root.addEventListener(
    "scroll",
    (e) => {
      const t = e.target;
      if (t.classList && t.classList.contains("cs")) {
        tint();
        return;
      }
      if (t.classList && t.classList.contains("car")) {
        const n = Math.round(t.scrollLeft / t.clientWidth),
          p = t.parentElement,
          ds = p.nextElementSibling;
        if (ds)
          [...ds.children].forEach((x, i) => x.classList.toggle("on", i === n));
        const cn = p.querySelector(".cn");
        if (cn) cn.textContent = n + 1 + "/" + t.children.length;
      }
    },
    true,
  );
  setInterval(() => {
    const t = clk();
    root.querySelectorAll(".tclk").forEach((x) => {
      x.textContent = t;
    });
  }, 5000);
  render();
  return {
    update(c) {
      cfg = c;
      S.mem = null;
      render();
    },
    restart() {
      S = fresh();
      TL.innerHTML = "";
      render();
    },
  };
}
function fitDevice(dev, pad, allowFull) {
  const full = allowFull && innerWidth <= 520;
  dev.classList.toggle("full", full);
  if (full) {
    dev.style.transform = "";
    return;
  }
  const p = dev.parentElement,
    s = Math.min(
      1,
      (p.clientHeight - pad * 2) / dev.offsetHeight,
      (p.clientWidth - pad * 2) / dev.offsetWidth,
    );
  dev.style.transform = s < 1 ? "scale(" + s + ")" : "";
}
mountPhone(document.getElementById("scr"), CFG);
const dv = document.getElementById("dev");
const ft = () => fitDevice(dv, 18, true);
addEventListener("resize", ft);
ft();
