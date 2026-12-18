/* Pearl Pal — draws the live character and runs the case study's interactive parts.
   Every part checks that its element exists, so the same file serves the homepage card
   and the case study page. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var I = "#083F54";

  /* ---------- Eyes: 14 shapes ---------- */
  var R = {
    open: '<ellipse cx="25" cy="32.5" rx="24.7" ry="32.3" fill="C"/><circle cx="15.7" cy="16.6" r="8" fill="#fff"/><circle cx="31.5" cy="41.3" r="3.8" fill="#fff"/>',
    wide: '<ellipse cx="25" cy="32.5" rx="27" ry="35" fill="C"/><circle cx="14.5" cy="15" r="10" fill="#fff"/><circle cx="33" cy="44" r="5" fill="#fff"/>',
    lookup: '<ellipse cx="25" cy="30" rx="24.7" ry="31" fill="C"/><circle cx="20" cy="9" r="8" fill="#fff"/><circle cx="33" cy="24" r="3.8" fill="#fff"/>',
    glance: '<ellipse cx="25" cy="32.5" rx="24.7" ry="32.3" fill="C"/><circle cx="33" cy="18" r="8" fill="#fff"/><circle cx="42" cy="38" r="3.8" fill="#fff"/>',
    blink: '<path d="M4 36 Q25 44 46 36" stroke="C" stroke-width="7" fill="none" stroke-linecap="round"/>',
    happy: '<path d="M5 42 Q25 6 45 42" stroke="C" stroke-width="7.5" fill="none" stroke-linecap="round"/>',
    content: '<path d="M6 38 Q25 26 44 38" stroke="C" stroke-width="6.5" fill="none" stroke-linecap="round"/>',
    sleepy: '<path d="M6 38 Q25 46 44 38" stroke="C" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 30 L42 30" stroke="C" stroke-width="3" stroke-linecap="round" opacity=".35"/>',
    stars: '<polygon points="25,2 32,22 50,24 36,37 41,58 25,46 9,58 14,37 0,24 18,22" fill="C"/><circle cx="20" cy="22" r="4.5" fill="#fff"/>',
    hearts: '<path d="M25 58 C6 42 -2 30 4 18 C10 6 24 8 25 20 C26 8 40 6 46 18 C52 30 44 42 25 58 Z" fill="#E8526A"/><circle cx="14" cy="20" r="4.5" fill="#fff"/>',
    sparkle: '<ellipse cx="25" cy="32.5" rx="24.7" ry="32.3" fill="C"/><path d="M15 6 L18 15 L27 18 L18 21 L15 30 L12 21 L3 18 L12 15 Z" fill="#fff"/><circle cx="33" cy="42" r="4" fill="#fff"/><circle cx="36" cy="26" r="2.4" fill="#fff"/>'
  };
  function eye(t, side, c) {
    c = c || I; var s;
    if (t === "squeeze") s = side
      ? '<path d="M42 16 L10 32.5 L42 49" stroke="C" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M8 16 L40 32.5 L8 49" stroke="C" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    else if (t === "wink") s = side ? R.happy : R.open;
    else if (t === "worried") s = R.open;
    else s = R[t] || R.open;
    return '<svg class="ey" viewBox="0 0 50 65" aria-hidden="true" focusable="false">' + s.split('"C"').join('"' + c + '"') + "</svg>";
  }
  var M = {
    smile: '<path d="M7 5 Q20 22 33 5" stroke="#083F54" stroke-width="6.6" fill="none" stroke-linecap="round"/>',
    small: '<path d="M13 9 Q20 15 27 9" stroke="#083F54" stroke-width="6" fill="none" stroke-linecap="round"/>',
    flat: '<path d="M13 12 L27 12" stroke="#083F54" stroke-width="6" stroke-linecap="round"/>',
    open: '<path d="M5 3 Q20 30 35 3 Z" fill="#083F54" stroke="#083F54" stroke-width="3" stroke-linejoin="round"/><ellipse cx="20" cy="15" rx="7" ry="3.5" fill="#FF8C8C"/>',
    o: '<ellipse cx="20" cy="12" rx="6.5" ry="8" fill="#083F54"/>',
    frown: '<path d="M11 16 Q20 8 29 16" stroke="#083F54" stroke-width="6" fill="none" stroke-linecap="round"/>',
    side: '<path d="M18 13 L32 10" stroke="#083F54" stroke-width="6" stroke-linecap="round"/>'
  };
  function mouth(t) { return '<svg class="mo" viewBox="0 0 40 24" aria-hidden="true" focusable="false">' + (M[t] || M.smile) + "</svg>"; }

  /* ---------- Hands, halo, effects ---------- */
  var H = {
    rest: [{ x: 167.2, y: 383.8 }, { x: 345.8, y: 383.8 }],
    wave: [{ x: 167.2, y: 383.8 }, { x: 418, y: 302.1, r: -28, c: "wv" }],
    up: [{ x: 118, y: 292, r: 28 }, { x: 395, y: 292, r: -28 }],
    clap: [{ x: 215, y: 372, c: "cpl" }, { x: 298, y: 372, c: "cpr" }],
    together: [{ x: 232, y: 396 }, { x: 281, y: 396 }],
    point: [{ x: 167.2, y: 383.8 }, { x: 412, y: 338, r: -12 }],
    chin: [{ x: 167.2, y: 383.8 }, { x: 321.1, y: 334.4, r: -10 }],
    soloup: [{ x: 167.2, y: 383.8 }, { x: 395, y: 292, r: -28 }]
  };
  function hand(h) { return '<span class="a hd ' + (h.c || "") + '" style="left:' + h.x + "em;top:" + h.y + "em;transform:rotate(" + (h.r || 0) + 'deg)"></span>'; }
  var CF = ["#139BC9", "#FFB4A2", "#FFD84D", "#7FC5DD", "#0D6B8F", "#FF8CA0", "#139BC9", "#FFD84D"];
  function fx(t) {
    if (t === "confetti") return CF.map(function (c, i) { return '<span class="a cf cfa" style="left:' + (90 + i * 52) + "em;top:" + (-20 + (i % 3) * 18) + "em;background:" + c + ";animation-delay:" + (-i * 0.22) + 's"></span>'; }).join("");
    if (t === "zz") return '<span class="a zz upf" style="left:6.6em;top:1.4em">z</span><span class="a zz upf" style="left:7.2em;top:.9em;animation-delay:-1.2s">z</span>';
    if (t === "sparkle") return [[95, 120], [440, 90], [470, 250]].map(function (p, i) { return '<span class="a sp tw" style="left:' + p[0] + "em;top:" + p[1] + "em;animation-delay:" + (-i * 0.4) + 's"></span>'; }).join("");
    return "";
  }
  function halo(t) {
    if (t === "none") return "";
    if (t === "orbit") return '<div class="a ox" style="inset:0"><div class="a oy" style="inset:0"><div class="a orr"><div class="ring"></div></div></div></div>';
    var cls = t === "fast" ? "hbf" : t === "dim" ? "dim" : "hb";
    return '<div class="a hl ' + cls + '"><span class="glow"></span><div class="ring"></div></div>';
  }
  var BLINKS = ["open", "wide", "worried", "glance", "lookup", "sparkle"];
  function P(o, w) {
    var hs = H[o.hands || "rest"], e = o.eyes || "open";
    var blinkC = o.fastBlink ? "pbx" : (BLINKS.indexOf(e) > -1 ? "pb" : "");
    var look = o.look ? "transform:translate(" + o.look[0] + "em," + o.look[1] + "em)" : "";
    var brows = o.brows ? '<svg class="brw" viewBox="0 0 160 22" aria-hidden="true" focusable="false"><path d="M14 18 L46 8 M114 8 L146 18" stroke="#083F54" stroke-width="5" stroke-linecap="round"/></svg>' : "";
    function ew(s) { var svg = eye(e, s); return blinkC ? svg.replace('class="ey"', 'class="ey ' + blinkC + '"') : svg; }
    return '<div class="pal" role="img" aria-label="' + (o.label || "Pearl Pal") + '" style="font-size:calc(' + w + ' / 570)">' +
      '<span class="a sh"></span><div class="in ' + (o.motion || "pf") + '"><div class="in ' + (o.tilt ? "tilt" : "") + '">' +
      '<span class="a ft" style="left:216.6em"></span><span class="a ft" style="left:294.5em"></span>' +
      '<div class="a bd"><span class="a chs"></span></div>' +
      '<div class="a hdx"><span class="a shn"></span>' + (o.blush === 0 ? "" : '<span class="a bl" style="left:8%"></span><span class="a bl" style="right:8%"></span>') +
      '<div class="a fc"><div class="fi" style="' + look + '">' + brows + '<div class="er">' + ew(0) + ew(1) + "</div>" + mouth(o.mouth || "smile") + "</div></div></div>" +
      hand(hs[0]) + hand(hs[1]) + halo(o.halo || "hover") + fx(o.fx) + "</div></div></div>";
  }
  window.PearlPal = { draw: P };

  /* ---------- The 20 states ---------- */
  var S = {
    hi: { n: "Hi there", w: "Greeting, first message", hands: "wave" },
    listening: { n: "Listening", w: "You are typing or talking", eyes: "wide", mouth: "small" },
    curious: { n: "Curious", w: "Asking a clarifying question", mouth: "o", tilt: 1 },
    thinking: { n: "Thinking", w: "Matching an expert, loading", eyes: "lookup", mouth: "side", hands: "chin", halo: "orbit", look: [13, -13] },
    explaining: { n: "Explaining", w: "Walking you through an answer", eyes: "glance", hands: "point", motion: "nod" },
    found: { n: "Expert found", w: "Match made, expert is joining", eyes: "sparkle", mouth: "open", hands: "up", motion: "hop" },
    typing: { n: "Expert is typing", w: "Waiting on a human reply", mouth: "small", hands: "together", fastBlink: 1 },
    empathy: { n: "Empathy", w: "Sick pet, bad news, stress", eyes: "worried", brows: 1, mouth: "frown", hands: "together", halo: "dim", motion: "pfs" },
    calm: { n: "Calm and steady", w: "Legal, medical, urgent topics", eyes: "content", mouth: "flat", halo: "dim", blush: 0, motion: "pfs" },
    reassuring: { n: "Reassuring", w: "It is okay, we have got this", eyes: "content", mouth: "smile", hands: "together", motion: "pfs" },
    excited: { n: "Excited", w: "Big win or great news", eyes: "stars", mouth: "open", hands: "up", halo: "fast", motion: "hop", fx: "confetti" },
    payment: { n: "Payment done", w: "Checkout complete", eyes: "happy", mouth: "open", hands: "clap", halo: "fast", fx: "confetti" },
    solved: { n: "Solved", w: "Answer accepted", eyes: "happy", hands: "soloup", motion: "nod" },
    thanks: { n: "Thank you", w: "You say thanks or rate 5 stars", eyes: "hearts", hands: "together" },
    surprised: { n: "Surprised", w: "An unexpected photo or detail", eyes: "wide", mouth: "o", hands: "up" },
    tip: { n: "Pro tip", w: "Sharing a shortcut or hint", eyes: "wink", hands: "point", fx: "sparkle" },
    oops: { n: "Oops", w: "Upload failed, retry needed", eyes: "squeeze", mouth: "small", hands: "chin" },
    sorry: { n: "Sorry", w: "Pal got something wrong", eyes: "worried", brows: 1, mouth: "small", hands: "together", halo: "dim", motion: "pfs" },
    snooze: { n: "Snoozing", w: "Chat has been idle a while", eyes: "sleepy", mouth: "small", halo: "dim", motion: "pfs", fx: "zz" },
    bye: { n: "Goodbye", w: "Chat closed", eyes: "happy", hands: "wave" }
  };
  function lab(k) { var o = { label: "Pearl Pal, " + S[k].n }; for (var p in S[k]) o[p] = S[k][p]; return o; }
  function mix(a, b) { var o = {}, p; for (p in a) o[p] = a[p]; for (p in b) o[p] = b[p]; return o; }

  /* ---------- Homepage card ---------- */
  if ($("ppCard")) $("ppCard").innerHTML = P(lab("hi"), "min(250px, 46vw)");

  /* ---------- Hero, tap to giggle ---------- */
  if ($("ppHeroPal")) {
    var heroW = "min(380px, 70vw)", HI = "Hi, I'm Pearl. Tell me what's going on and I'll find the right expert for you.", gt;
    var heroDraw = function (g) {
      $("ppHeroPal").innerHTML = g ? P({ label: "Pearl Pal giggling", eyes: "happy", mouth: "open", hands: "up", motion: "gig", fx: "sparkle" }, heroW) : P(lab("hi"), heroW);
    };
    heroDraw(false);
    $("ppHeroPal").addEventListener("click", function () {
      clearTimeout(gt); heroDraw(true); $("ppHeroBub").textContent = "Hehe, that tickles!";
      gt = setTimeout(function () { heroDraw(false); $("ppHeroBub").textContent = HI; }, 1500);
    });
    $("ppHeroPal").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.click(); } });
  }

  /* ---------- Three concepts ---------- */
  function face(c, gap, top, left, width, scale) {
    return '<div style="position:absolute;left:' + left + "em;width:" + width + "em;top:" + top + 'em"><div style="display:flex;flex-direction:column;align-items:center;font-size:' + scale + 'em"><div style="display:flex;gap:' + gap + 'em">' +
      eye("open", 0, c).replace('class="ey"', 'class="ey pb" style="width:49.4em;height:64.6em;display:block"') +
      eye("open", 1, c).replace('class="ey"', 'class="ey pb" style="width:49.4em;height:64.6em;display:block"') +
      '</div><svg viewBox="0 0 40 24" style="width:40em;height:24em;margin-top:9em;display:block" aria-hidden="true"><path d="M9 6 Q20 19 31 6" stroke="' + c + '" stroke-width="6" fill="none" stroke-linecap="round"/></svg></div></div>';
  }
  function blush(l, t, w, h, col) { return '<span style="position:absolute;left:' + l + "em;top:" + t + "em;width:" + w + "em;height:" + h + "em;border-radius:50%;background:radial-gradient(closest-side," + col + ',transparent)"></span>'; }
  function shadow(l, t, w) { return '<span style="position:absolute;left:' + l + "em;top:" + t + "em;width:" + w + 'em;height:14em;border-radius:50%;background:radial-gradient(closest-side,rgba(8,63,84,.2),transparent)"></span>'; }
  var PEARL = "radial-gradient(circle at 34% 28%,#fff,#E6E0F6 70%,#D3EAF7)";
  function orb(w) {
    return '<div class="pp-concept" role="img" aria-label="Pearl Orb concept" style="position:relative;width:300em;height:280em;font-size:calc(' + w + ' / 300)">' + shadow(90, 250, 120) +
      '<span style="position:absolute;left:34em;top:18em;width:232em;height:232em;border-radius:50%;border:9em solid #2AA6F8;border-right-color:transparent;border-left-color:transparent;transform:rotate(30deg);animation:spin 14s linear infinite"></span>' +
      '<span style="position:absolute;left:78em;top:62em;width:144em;height:144em;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0%,#F3F0FB 35%,#E6E0F6 65%,#D3EAF7 100%);box-shadow:inset -10em -14em 26em rgba(42,166,248,.18)"></span>' +
      blush(96, 142, 30, 16, "rgba(255,140,160,.7)") + blush(174, 142, 30, 16, "rgba(255,140,160,.7)") + face("#2E3538", 40, 112, 78, 144, 0.42) +
      '<span style="position:absolute;left:44em;top:170em;width:40em;height:40em;border-radius:50%;background:' + PEARL + '"></span><span style="position:absolute;left:218em;top:46em;width:36em;height:36em;border-radius:50%;background:' + PEARL + '"></span></div>';
  }
  function shelly(w) {
    return '<div class="pp-concept" role="img" aria-label="Shelly concept" style="position:relative;width:300em;height:280em;font-size:calc(' + w + ' / 300)"><div class="pf" style="position:absolute;inset:0">' + shadow(92, 256, 116) +
      '<span style="position:absolute;left:100em;top:236em;width:40em;height:24em;border-radius:50%;background:#F07A62"></span><span style="position:absolute;left:160em;top:236em;width:40em;height:24em;border-radius:50%;background:#F07A62"></span>' +
      '<span style="position:absolute;left:64em;top:96em;width:172em;height:152em;border-radius:48% 48% 44% 44%;background:radial-gradient(circle at 40% 30%,#FFD9C6 0%,#FFB497 45%,#FF9A80 80%)"></span>' +
      '<span style="position:absolute;left:58em;top:40em;width:184em;height:96em;border-radius:92em 92em 14em 14em;background:repeating-conic-gradient(from -90deg at 50% 100%,#FFD84D 0deg 9deg,#FFC21F 9deg 18deg);box-shadow:0 6em 0 #F2B300"></span>' +
      blush(84, 170, 34, 18, "rgba(230,90,120,.55)") + blush(182, 170, 34, 18, "rgba(230,90,120,.55)") + face("#3B1F4A", 46, 136, 64, 172, 0.5) +
      '<span style="position:absolute;left:131em;top:200em;width:38em;height:38em;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#F4F1FB 60%,#D3EAF7);box-shadow:0 0 14em rgba(255,255,255,.9)"></span>' +
      '<span style="position:absolute;left:108em;top:208em;width:30em;height:26em;border-radius:50%;background:#FFC4A8"></span><span style="position:absolute;left:162em;top:208em;width:30em;height:26em;border-radius:50%;background:#FFC4A8"></span></div></div>';
  }
  if ($("ppOrb")) {
    $("ppOrb").innerHTML = orb("210px");
    $("ppShelly").innerHTML = shelly("210px");
    $("ppPalc").innerHTML = P({ label: "Pearl Pal concept", hands: "wave" }, "230px");
  }

  /* ---------- Build ---------- */
  if ($("ppBuildPal")) {
    $("ppBuildPal").innerHTML = P({ label: "Pearl Pal anatomy" }, "min(340px, 76vw)");
    $("ppSizes").innerHTML = [64, 40, 24].map(function (s, i) {
      return '<div><span class="pp-av" style="width:' + s + "px;height:" + s + 'px"><span>' + P({ label: "Pearl Pal avatar at " + s + " pixels", halo: "none", mouth: s < 30 ? "flat" : "smile" }, (s * 1.55) + "px") + "</span></span>" + ["Teaser", "Chat", "Icon"][i] + " " + s + "</div>";
    }).join("");
  }

  /* ---------- Expressions ---------- */
  if ($("ppGrid")) $("ppGrid").innerHTML = Object.keys(S).map(function (k) {
    return '<div class="pp-x"><div class="p">' + P(lab(k), "128px") + "</div><b>" + S[k].n + "</b><span>" + S[k].w + "</span></div>";
  }).join("");

  /* ---------- Eye language ---------- */
  var EL = [["open", "Open", "Default, with blink"], ["blink", "Blink", "Double blink after a reply"], ["wide", "Wide", "Paying attention"], ["lookup", "Look up", "Thinking"], ["glance", "Glance", "Pointing at a card"], ["happy", "Happy arcs", "Joy, laughing"], ["content", "Content", "Calm, reassuring"], ["sleepy", "Sleepy", "Idle too long"], ["stars", "Stars", "Excited"], ["hearts", "Hearts", "Grateful"], ["squeeze", "Squeeze", "Oops, embarrassed"], ["sparkle", "Sparkle", "Touched, amazed"], ["wink", "Wink", "Pro tip, playful"], ["worried", "Worried", "Empathy"]];
  if ($("ppEyes")) $("ppEyes").innerHTML = EL.map(function (e) {
    return '<div><span class="pr">' + eye(e[0], 0) + eye(e[0], 1) + "</span><b>" + e[1] + '</b><span class="u">' + e[2] + "</span></div>";
  }).join("");

  /* ---------- Cuteness dial ---------- */
  var T = [
    ["Cars and mechanics", 3, "Focused, can-do", "Small nod when you describe the problem", "Let's figure out that noise. What happens right before it starts?", { eyes: "open", mouth: "small", motion: "nod" }],
    ["Health and medical", 2, "Calm and caring", "Slow breath only, no hops or confetti", "I'm sorry you're not feeling well. When did it start?", { eyes: "content", mouth: "small", hands: "together", motion: "pfs", halo: "dim" }],
    ["Legal", 1, "Calm, serious, steady", "Still body, slow blink, halo glow off", "Let's get the facts straight first. Which state are you in?", { eyes: "open", mouth: "flat", blush: 0, motion: "none", halo: "dim" }],
    ["Pets and vets", 3, "Warm and gentle", "Soft lean in, hands together", "Poor thing. How is your dog acting right now?", { eyes: "worried", brows: 1, mouth: "small", hands: "together", motion: "pfs" }],
    ["Tech and computers", 4, "Curious and upbeat", "Head tilt, quick glance at your screenshot", "Let's debug this together. What does the error say?", { eyes: "glance", mouth: "smile", tilt: 1 }],
    ["Home improvement", 4, "Hands-on and cheerful", "Points at the photo upload button", "Fixer time. Can you send a photo of the leak?", { eyes: "open", mouth: "smile", hands: "point", motion: "nod" }],
    ["Tax and money", 2, "Focused and reassuring", "Nods as each step is done", "Numbers can be stressful. Let's take it one form at a time.", { eyes: "content", mouth: "small", motion: "nod", blush: 0 }],
    ["Urgent or upset", 1, "Calm first, cute later", "No idle animation except blink", "I'm here. Let's sort this out quickly.", { eyes: "open", mouth: "flat", blush: 0, motion: "none", halo: "dim" }]
  ];
  function setT(i) {
    var t = T[i];
    document.querySelectorAll("#ppTopics button").forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
    $("ppDialPal").innerHTML = P(mix({ label: "Pearl Pal, " + t[2] }, t[5]), "min(190px, 50vw)");
    $("ppFace").textContent = t[2];
    $("ppPips").innerHTML = [1, 2, 3, 4, 5].map(function (n) { return '<i class="' + (n <= t[1] ? "on" : "") + '"></i>'; }).join("");
    $("ppLvl").textContent = "Cuteness " + t[1] + " of 5";
    $("ppMove").textContent = t[3];
    $("ppSay").textContent = t[4];
  }
  if ($("ppTopics")) {
    $("ppTopics").innerHTML = T.map(function (t, i) { return '<button type="button" id="pp-topic-' + i + '" aria-pressed="false">' + t[0] + "</button>"; }).join("");
    $("ppTopics").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setT(+b.id.split("-")[2]); });
    setT(0);
  }

  /* ---------- Motion timings ---------- */
  var B = [["Halo turn, idle", 9, "9 s"], ["Blink", 4, "every 4 s"], ["Idle breath", 3.4, "3.4 s"], ["Halo hover", 2.8, "2.8 s"], ["Thinking orbit", 1.6, "1.6 s"], ["Halo turn, busy", 0.9, "0.9 s"], ["Hop", 0.62, "0.62 s"], ["Walk step", 0.45, "0.45 s"], ["Quick walk", 0.35, "0.35 s"], ["Enter the chat", 0.3, "300 ms"], ["Clap", 0.2, "0.2 s"]];
  if ($("ppBars")) $("ppBars").innerHTML = B.map(function (b) {
    return '<div class="pp-bar"><span>' + b[0] + '</span><span class="t"><i style="width:' + Math.max(2, b[1] / 9 * 100) + '%"></i></span><em>' + b[2] + "</em></div>";
  }).join("");

  /* ---------- Payment done ---------- */
  var ST = [["Paying", "0 to 0.8 s, halo orbits"], ["It worked", "0.8 s, eyes go wide"], ["Celebrate", "1 to 2.2 s, stars, 2 hops, confetti"], ["Clap", "2.2 to 3 s, 3 to 4 claps"], ["Settle", "after 3 s, back to calm"]];
  var PS = [S.thinking, { eyes: "sparkle", mouth: "o", hands: "up" }, S.excited, S.payment, { eyes: "content", mouth: "smile", hands: "together", motion: "pfs" }];
  if ($("ppPay")) {
    $("ppSteps").innerHTML = ST.map(function (s, i) { return '<li id="pp-st-' + i + '"><b>' + s[0] + "</b>" + s[1] + "</li>"; }).join("");
    var showP = function (i) {
      $("ppPay").innerHTML = P(mix({ label: "Pearl Pal, " + ST[i][0] }, PS[i]), "min(210px, 56vw)");
      document.querySelectorAll("#ppSteps li").forEach(function (l, j) { l.classList.toggle("on", j === i); });
    };
    showP(4);
    var pt = [];
    $("ppPlay").addEventListener("click", function () {
      pt.forEach(clearTimeout);
      pt = [0, 800, 1000, 2200, 3000].map(function (ms, i) { return setTimeout(function () { showP(i); }, ms); });
    });
  }

  /* ---------- Pause Pal when it is off screen ---------- */
  if ("IntersectionObserver" in window) {
    var palWatch = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("pp-off", !e.isIntersecting); });
    }, { rootMargin: "120px" });
    document.querySelectorAll("[data-pp-watch]").forEach(function (el) { palWatch.observe(el); });
  }
})();
