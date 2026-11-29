/* BrightWorld — page behaviour (jQuery + Bootstrap 5) */
$(function () {
  "use strict";

  /* ---------------- Data ---------------- */
  var topics = [
    { id: "math", name: "Math Magic", note: "Numbers & shapes", bg: "#fff4d6" },
    { id: "science", name: "Science Lab", note: "Space & nature", bg: "#e3f2ff" },
    { id: "reading", name: "Reading Land", note: "Words & tales", bg: "#e7f8f2" },
    { id: "art", name: "Art Studio", note: "Colour & craft", bg: "#ffe8f0" },
    { id: "geo", name: "Geography", note: "Maps & seas", bg: "#fff1e0" },
    { id: "life", name: "Life Skills", note: "Kindness & care", bg: "#f1ecff" }
  ];

  var stories = [
    { title: "The Starry Balloon", tag: "Friendship", color: "#d5f6e9", ink: "#0f7c69", topic: "reading", scene: "balloon",
      pages: ["Three friends found an old balloon behind the library, patched with every colour of the rainbow.",
              "They floated above the rooftops and counted the stars until they ran out of numbers.",
              "When they landed, they made a promise: every adventure is better when you share it."] },
    { title: "Luna and the Moon Cat", tag: "Fantasy", color: "#ece5ff", ink: "#6a4bd1", topic: "science", scene: "moon",
      pages: ["Luna couldn't sleep, so she waved at the Moon. A small white cat waved back!",
              "The Moon Cat showed her why the Moon changes shape — it's the sunlight we see that moves.",
              "Luna drew the Moon every night for a month and watched it grow round, then thin again."] },
    { title: "The Brave Little Sailor", tag: "Adventure", color: "#ffe5ec", ink: "#c2335f", topic: "geo", scene: "sail",
      pages: ["Milo built a tiny boat and named it Brave, even though he felt a bit scared.",
              "With a map and a compass he sailed past seven islands, learning north, south, east and west.",
              "Being brave, Milo learned, means feeling scared and trying anyway."] },
    { title: "The Hidden Garden", tag: "Kindness", color: "#e3f6d8", ink: "#3d8a2a", topic: "life", scene: "garden",
      pages: ["Behind a mossy gate, Asha found a garden where every flower was drooping.",
              "She watered one flower each day, and talked to the snails and bees as she worked.",
              "By spring the garden was bursting with colour — small kind acts grow big things."] },
    { title: "Dino Count Day", tag: "Numbers", color: "#fff1c9", ink: "#9a6a00", topic: "math", scene: "dino",
      pages: ["Rory the dinosaur had ten eggs to look after, and one went rolling down the hill!",
              "He counted: 10 take away 1 makes 9. Then 2 more rolled away… how many now?",
              "With help from his friends, Rory found all ten. Counting together is fun!"] },
    { title: "Paint the Rainbow", tag: "Creativity", color: "#ffe8f0", ink: "#c2335f", topic: "art", scene: "rainbow",
      pages: ["Pip had only three paint pots: red, yellow and blue.",
              "She mixed red and yellow to make orange, then blue and yellow to make green!",
              "Soon her whole rainbow was finished — all from just three colours."] },
    { title: "Rocket to the Red Planet", tag: "Science", color: "#e3f2ff", ink: "#1c4f9c", topic: "science", scene: "rocket",
      pages: ["Zara built a cardboard rocket and imagined a trip to Mars, the red planet.",
              "Mars is red because its dust has rust in it — just like an old bicycle!",
              "Zara dreamed of the day real explorers will walk on its red sand."] }
  ];

  var games = [
    { id: "math", name: "Math Quest", type: "quiz", scene: "math" },
    { id: "abc", name: "ABC Balloons", type: "quiz", scene: "abc" },
    { id: "order", name: "Number Hop", type: "order", scene: "puzzle" },
    { id: "science", name: "Science Spark", type: "quiz", scene: "science" },
    { id: "memory", name: "Memory Cards", type: "memory", scene: "memory" }
  ];

  var features = [
    { title: "Island of Imagination", text: "Join Mia, Leo and Aria as they sail an airship to a floating island full of puzzles, castles and new friends.", scene: "isles", story: 0 },
    { title: "The Moonlight Library", text: "Every book on the Moon's shelf opens a new world. Read along with Luna and her clever Moon Cat.", scene: "night", story: 1 },
    { title: "Seven-Island Voyage", text: "Grab a compass and help Milo find his way across the sea — learning directions as you go.", scene: "sea", story: 2 }
  ];

  var reviews = [
    { initial: "A", bg: "#ff7aa8" }, { initial: "B", bg: "#4fb3f0" }, { initial: "C", bg: "#159a82" }
  ];

  /* ---------------- Small helpers ---------------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var toastTimer;
  function toast(msg) {
    var $t = $("#toast").text(msg).addClass("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { $t.removeClass("show"); }, 2800);
  }
  function stars(n, w, h, seed) {
    var out = "", s = seed || 7;
    for (var i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; var x = s / 233280 * w; s = (s * 9301 + 49297) % 233280; var y = s / 233280 * h;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i % 3 ? 1.2 : 2) + '" fill="#fff" opacity=".9"/>'; }
    return out;
  }

  /* ---------------- SVG pictures ---------------- */
  var topicIcon = {
    math: '<rect x="6" y="30" width="26" height="26" rx="5" fill="#ff7aa8"/><rect x="34" y="30" width="26" height="26" rx="5" fill="#4fb3f0"/><rect x="20" y="6" width="26" height="26" rx="5" fill="#ffc83d"/><g font-family="Baloo 2" font-weight="800" font-size="18" fill="#fff" text-anchor="middle"><text x="19" y="50">2</text><text x="47" y="50">3</text><text x="33" y="26">1</text></g>',
    science: '<path d="M26 6h16v4h-3v16l14 26a5 5 0 0 1-4 8H17a5 5 0 0 1-4-8l14-26V10h-3z" fill="#e3f2ff" stroke="#1c4f9c" stroke-width="3"/><path d="M19 44h30l5 10a3 3 0 0 1-3 4H17a3 3 0 0 1-3-4z" fill="#8e6cf0"/><circle cx="30" cy="50" r="3" fill="#fff"/><circle cx="40" cy="46" r="2" fill="#fff"/>',
    reading: '<path d="M4 16c10-4 20-3 29 4v38c-9-6-19-7-29-3z" fill="#fff" stroke="#159a82" stroke-width="3"/><path d="M64 16c-10-4-20-3-29 4v38c9-6 19-7 29-3z" fill="#fff" stroke="#159a82" stroke-width="3"/><path d="M10 26h16M10 34h16M10 42h14M42 26h16M42 34h16M42 42h12" stroke="#9fd9c9" stroke-width="3" stroke-linecap="round"/>',
    art: '<path d="M34 6C16 6 4 18 4 34s12 26 24 26c6 0 6-6 3-9s-2-8 4-8h10c10 0 17-6 17-15C62 16 50 6 34 6z" fill="#ffd9a0"/><circle cx="20" cy="28" r="5" fill="#e0475f"/><circle cx="32" cy="18" r="5" fill="#4fb3f0"/><circle cx="46" cy="22" r="5" fill="#159a82"/><circle cx="18" cy="42" r="5" fill="#8e6cf0"/><path d="M58 4 40 40" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>',
    geo: '<circle cx="34" cy="30" r="24" fill="#4fb3f0"/><path d="M20 16c6 2 8 8 4 12s2 10 8 8 8 6 4 12M40 10c-2 6 4 8 8 6s6 6 2 10" fill="#6cc46a" stroke="#6cc46a" stroke-width="6" stroke-linecap="round"/><path d="M22 58h24M34 54v4" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>',
    life: '<path d="M14 30h34v22a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#4fb3f0"/><path d="M48 34l12-10" stroke="#4fb3f0" stroke-width="5" stroke-linecap="round"/><path d="M20 30q12-14 24 0" stroke="#1c4f9c" stroke-width="4" fill="none"/><circle cx="62" cy="20" r="2" fill="#4fb3f0"/><circle cx="58" cy="14" r="2" fill="#4fb3f0"/><path d="M8 16c0-6 8-6 8 0 0-6 8-6 8 0 0 6-8 10-8 10s-8-4-8-10z" fill="#ff7aa8"/>'
  };

  function storyScene(kind) {
    var b = '<svg viewBox="0 0 280 170" aria-hidden="true">';
    if (kind === "balloon") {
      b += '<rect width="280" height="170" fill="#1b2a6b"/>' + stars(40, 280, 170, 3) +
        '<circle cx="230" cy="36" r="16" fill="#ffe9a8"/><g transform="translate(110 22)"><path d="M30 0C12 0 0 14 0 34c0 20 18 34 24 46h12c6-12 24-26 24-46C60 14 48 0 30 0z" fill="#ff7aa8"/><path d="M30 0c-8 0-12 16-12 34 0 20 6 34 6 46h12c0-12 6-26 6-46 0-18-4-34-12-34z" fill="#ffc83d"/><rect x="18" y="86" width="24" height="18" rx="3" fill="#b07a45"/><circle cx="24" cy="84" r="5" fill="#ffd2a8"/><circle cx="36" cy="84" r="5" fill="#8a5a2b"/></g>';
    } else if (kind === "moon") {
      b += '<rect width="280" height="170" fill="#22306e"/>' + stars(30, 280, 120, 11) +
        '<circle cx="190" cy="60" r="38" fill="#ffe9a8"/><circle cx="208" cy="48" r="34" fill="#22306e"/><path d="M0 140q70-24 140 0t140 0v30H0z" fill="#3d4c97"/><g transform="translate(70 104)"><circle cx="14" cy="10" r="10" fill="#ffd2a8"/><path d="M4 8q10-14 20 0" fill="#5a3418"/><path d="M2 40l4-20h16l4 20z" fill="#8e6cf0"/></g><g transform="translate(120 118)" fill="#fff"><ellipse cx="14" cy="16" rx="13" ry="10"/><circle cx="26" cy="6" r="7"/><path d="M21 1l2-6 3 5zM29 1l3-6 1 6z"/></g>';
    } else if (kind === "sail") {
      b += '<rect width="280" height="170" fill="#9ed8ff"/><use href="#cloud" x="20" y="16" width="90" height="36"/><use href="#cloud" x="180" y="30" width="80" height="32"/>' +
        '<path d="M140 30v80" stroke="#8a5a2b" stroke-width="4"/><path d="M142 32l50 70h-50z" fill="#fff"/><path d="M138 44l-36 58h36z" fill="#ffe5ec"/><path d="M92 110h108l-14 22h-80z" fill="#b5651d"/><circle cx="150" cy="104" r="7" fill="#ffd2a8"/>' +
        '<path d="M0 128q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0v42H0z" fill="#2a8fd0"/><path d="M0 146q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0v24H0z" fill="#1c6fb0"/>';
    } else if (kind === "garden") {
      b += '<rect width="280" height="170" fill="#bfe9a8"/><path d="M90 170V70a50 50 0 0 1 100 0v100" fill="none" stroke="#5fbf58" stroke-width="18"/>' +
        '<circle cx="40" cy="40" r="34" fill="#5fbf58"/><circle cx="250" cy="44" r="38" fill="#4fae4a"/><path d="M0 140h280v30H0z" fill="#6cc46a"/>';
      var cols = ["#ff7aa8", "#ffc83d", "#8e6cf0", "#ff8a3d", "#fff"];
      for (var i = 0; i < 12; i++) { var x = 12 + i * 23, y = 136 + (i % 3) * 8; b += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + cols[i % 5] + '"/><circle cx="' + x + '" cy="' + y + '" r="2.5" fill="#f2b01e"/>'; }
      b += '<g transform="translate(128 92)"><circle cx="12" cy="10" r="10" fill="#c98b5a"/><path d="M2 8q10-16 20 0" fill="#3a2414"/><path d="M0 44l4-24h16l4 24z" fill="#4fb3f0"/></g>';
    } else if (kind === "dino") {
      b += '<rect width="280" height="170" fill="#ffe7b3"/><circle cx="230" cy="40" r="22" fill="#ffc83d"/><path d="M0 130q70-20 140 0t140 0v40H0z" fill="#e8b563"/>' +
        '<g transform="translate(70 50)"><ellipse cx="70" cy="60" rx="50" ry="30" fill="#6cc46a"/><path d="M100 50q30-10 24-46-4-8-14-4 0 30-18 36z" fill="#6cc46a"/><circle cx="116" cy="6" r="3" fill="#2a2140"/><path d="M22 60q-30 0-30 20 20-6 34-8z" fill="#6cc46a"/><rect x="44" y="78" width="12" height="20" rx="4" fill="#4fae4a"/><rect x="84" y="78" width="12" height="20" rx="4" fill="#4fae4a"/><path d="M40 34l8-10 8 10 8-10 8 10 8-10 8 10" fill="#ffc83d"/></g>' +
        '<ellipse cx="40" cy="138" rx="9" ry="12" fill="#fff"/><ellipse cx="60" cy="142" rx="9" ry="12" fill="#fff4d6"/><ellipse cx="240" cy="140" rx="9" ry="12" fill="#fff"/>';
    } else if (kind === "rainbow") {
      b += '<rect width="280" height="170" fill="#e3f2ff"/>';
      var rc = ["#e0475f", "#ff8a3d", "#ffc83d", "#6cc46a", "#4fb3f0", "#8e6cf0"];
      for (var r = 0; r < 6; r++) b += '<path d="M' + (40 + r * 12) + ' 150a' + (100 - r * 12) + ' ' + (100 - r * 12) + ' 0 0 1 ' + (200 - r * 24) + ' 0" fill="none" stroke="' + rc[r] + '" stroke-width="12"/>';
      b += '<use href="#cloud" x="10" y="118" width="90" height="36"/><use href="#cloud" x="180" y="118" width="90" height="36"/><circle cx="60" cy="40" r="10" fill="#e0475f"/><circle cx="84" cy="34" r="10" fill="#ffc83d"/><circle cx="108" cy="40" r="10" fill="#4fb3f0"/>';
    } else if (kind === "rocket") {
      b += '<rect width="280" height="170" fill="#2b1f5c"/>' + stars(36, 280, 170, 21) +
        '<circle cx="220" cy="120" r="40" fill="#e2603b"/><circle cx="206" cy="106" r="8" fill="#c24a2a"/><circle cx="232" cy="132" r="6" fill="#c24a2a"/>' +
        '<g transform="translate(80 30) rotate(30 30 50)"><path d="M30 0c18 14 22 40 18 70H12C8 40 12 14 30 0z" fill="#fff"/><circle cx="30" cy="34" r="9" fill="#4fb3f0" stroke="#1c4f9c" stroke-width="3"/><path d="M12 54 0 78h14zM48 54l12 24H46z" fill="#e0475f"/><path d="M18 70q12 30 24 0z" fill="#ffc83d"/></g>';
    }
    return b + "</svg>";
  }

  function gameScene(kind) {
    var b = '<svg viewBox="0 0 200 150" aria-hidden="true">';
    if (kind === "math") b += '<rect width="200" height="150" fill="#bfe9dd"/><path d="M40 30h50v40c0 24-25 36-25 36S40 94 40 70z" fill="#4fb3f0" stroke="#1c4f9c" stroke-width="4"/><path d="M65 44v40M50 62h30" stroke="#ffc83d" stroke-width="7" stroke-linecap="round"/><text x="140" y="80" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="34" fill="#1c4f9c">5+2=?</text>';
    if (kind === "abc") { b += '<rect width="200" height="150" fill="#cdeeff"/>'; [["A", 50, 60, "#ffc83d"], ["B", 100, 48, "#ff7aa8"], ["C", 150, 62, "#8e6cf0"]].forEach(function (l) {
      b += '<path d="M' + l[1] + ' ' + (l[2] + 30) + 'q-4 20 4 40" stroke="#5b6b85" stroke-width="2" fill="none"/><ellipse cx="' + l[1] + '" cy="' + l[2] + '" rx="24" ry="30" fill="' + l[3] + '"/><text x="' + l[1] + '" y="' + (l[2] + 11) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="32" fill="#fff">' + l[0] + '</text>'; }); }
    if (kind === "puzzle") { b += '<rect width="200" height="150" fill="#4fb3f0"/>'; var c = ["#ffc83d", "#ff7aa8", "#6cc46a", "#8e6cf0", "#ff8a3d", "#fff"];
      for (var i = 0; i < 6; i++) { var x = 40 + (i % 3) * 42, y = 24 + Math.floor(i / 3) * 42; b += '<rect x="' + x + '" y="' + y + '" width="36" height="36" rx="8" fill="' + c[i] + '"/><text x="' + (x + 18) + '" y="' + (y + 26) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#1c4f9c">' + (i + 1) + '</text>'; } }
    if (kind === "science") b += '<rect width="200" height="150" fill="#d9ecff"/><g fill="none" stroke="#1c4f9c" stroke-width="4"><ellipse cx="80" cy="64" rx="44" ry="16"/><ellipse cx="80" cy="64" rx="44" ry="16" transform="rotate(60 80 64)"/><ellipse cx="80" cy="64" rx="44" ry="16" transform="rotate(-60 80 64)"/></g><circle cx="80" cy="64" r="8" fill="#e0475f"/><path d="M136 40h20v4h-3v20l16 28a5 5 0 0 1-4 8h-38a5 5 0 0 1-4-8l16-28V44h-3z" fill="#fff" stroke="#1c4f9c" stroke-width="3"/><path d="M130 82h32l6 12a3 3 0 0 1-3 4h-38a3 3 0 0 1-3-4z" fill="#4fb3f0"/>';
    if (kind === "memory") b += '<rect width="200" height="150" fill="#bfe9dd"/><rect x="38" y="24" width="56" height="78" rx="10" fill="#4fb3f0" transform="rotate(-10 66 63)"/><path d="M66 44l7 14 15 2-11 10 3 15-14-7-14 7 3-15-11-10 15-2z" fill="#ffc83d" transform="rotate(-10 66 63)"/><rect x="104" y="24" width="56" height="78" rx="10" fill="#fff3d6" transform="rotate(10 132 63)"/><path d="M132 84s-20-12-20-26a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 14-20 26-20 26z" fill="#8e6cf0" transform="rotate(10 132 63)"/>';
    return b + "</svg>";
  }

  function featureScene(kind) {
    var b = '<svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    if (kind === "isles") {
      b += '<defs><linearGradient id="fs1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8f2"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient></defs><rect width="600" height="340" fill="url(#fs1)"/>' +
        '<use href="#cloud" x="20" y="250" width="220" height="88"/><use href="#cloud" x="380" y="260" width="220" height="88"/><use href="#isle" x="20" y="40" width="170" height="145"/><use href="#isle" x="440" y="60" width="150" height="128"/><use href="#isle" x="250" y="10" width="90" height="76" opacity=".7"/>' +
        '<g class="float" transform="translate(190 120)"><ellipse cx="110" cy="40" rx="110" ry="40" fill="#ffc83d"/><path d="M10 40h200" stroke="#f2b01e" stroke-width="4"/><path d="M60 72l-10 40M160 72l10 40" stroke="#8a5a2b" stroke-width="4"/><path d="M30 110h160l-20 40H50z" fill="#b5651d"/><circle cx="80" cy="104" r="11" fill="#ffd2a8"/><circle cx="110" cy="102" r="11" fill="#c98b5a"/><circle cx="140" cy="104" r="11" fill="#ffd2a8"/><path d="M70 98q10-14 20 0M100 96q10-14 20 0M130 98q10-14 20 0" fill="#5a3418"/></g>';
    } else if (kind === "night") {
      b += '<rect width="600" height="340" fill="#22306e"/>' + stars(70, 600, 340, 5) + '<circle cx="420" cy="120" r="80" fill="#ffe9a8"/><circle cx="380" cy="100" r="12" fill="#f5d98a"/><circle cx="450" cy="150" r="16" fill="#f5d98a"/>';
      var bc = ["#e0475f", "#4fb3f0", "#ffc83d", "#159a82", "#8e6cf0", "#ff8a3d", "#fff"];
      for (var i = 0; i < 14; i++) b += '<rect x="' + (60 + i * 18) + '" y="' + (210 + (i % 3) * 6) + '" width="14" height="' + (70 - (i % 3) * 6) + '" rx="2" fill="' + bc[i % 7] + '"/>';
      b += '<rect x="50" y="280" width="270" height="12" fill="#8a5a2b"/><g transform="translate(330 240)" fill="#fff"><ellipse cx="24" cy="30" rx="24" ry="18"/><circle cx="46" cy="12" r="13"/><path d="M38 2l4-12 6 10zM52 2l6-12 2 12z"/></g>';
    } else {
      b += '<rect width="600" height="340" fill="#9ed8ff"/><use href="#cloud" x="40" y="30" width="160" height="64"/><use href="#cloud" x="380" y="20" width="180" height="72"/>' +
        '<path d="M60 220q40-40 80 0zM470 214q40-50 90 0z" fill="#6cc46a"/><path d="M290 60v150" stroke="#8a5a2b" stroke-width="6"/><path d="M294 64l90 130h-90z" fill="#fff"/><path d="M286 84l-64 110h64z" fill="#ffe5ec"/><path d="M200 212h200l-26 40H226z" fill="#b5651d"/><circle cx="310" cy="202" r="12" fill="#ffd2a8"/>' +
        '<path d="M0 236q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0v104H0z" fill="#2a8fd0"/><path d="M0 270q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0v70H0z" fill="#1c6fb0"/>';
    }
    return b + "</svg>";
  }

  /* ---------------- Render ---------------- */
  $("#topicGrid").html(topics.map(function (t) {
    return '<div class="col-6 col-md-4 col-lg-2 reveal"><button class="topic-card" data-topic="' + t.id + '" style="background:' + t.bg + '">' +
      '<svg viewBox="0 0 68 64" aria-hidden="true">' + topicIcon[t.id] + '</svg><h3>' + t.name + '</h3><small>' + t.note + '</small></button></div>';
  }).join(""));

  var activeTopic = null;
  function renderStories() {
    var list = stories.map(function (s, i) { return { s: s, i: i }; }).filter(function (o) { return !activeTopic || o.s.topic === activeTopic; });
    var html = list.map(function (o) {
      var s = o.s;
      return '<div><button class="story-card" data-story="' + o.i + '">' + storyScene(s.scene) +
        '<div class="body"><h3>' + esc(s.title) + '</h3><span class="tag" style="background:' + s.color + ';color:' + s.ink + '">' + esc(s.tag) + '</span></div></button></div>';
    }).join("");
    $("#storyRail").html(html || '<p class="empty-note">No stories in this world yet — try another topic!</p>').scrollLeft(0);
  }
  renderStories();

  $("#gameGrid").html(games.map(function (g, i) {
    return '<div class="col reveal"><button class="game-card" data-game="' + i + '"><span class="badge-live">Play now</span>' + gameScene(g.scene) +
      '<span class="label">' + g.name + '</span><span class="play" style="bottom:46px" aria-hidden="true"></span></button></div>';
  }).join(""));

  $("#featureSlides").html(features.map(function (f, i) {
    return '<div class="carousel-item' + (i ? "" : " active") + '"><div class="feature-box row g-0 align-items-stretch">' +
      '<div class="col-md-7 scene">' + featureScene(f.scene) + '</div>' +
      '<div class="col-md-5 copy d-flex flex-column justify-content-center"><h3>' + f.title + '</h3><p>' + f.text + '</p>' +
      '<div><button class="btn btn-pill btn-sun open-story" data-story="' + f.story + '">Start Adventure →</button></div></div></div></div>';
  }).join(""));
  $("#featureDots").html(features.map(function (f, i) {
    return '<button type="button" data-bs-target="#featureCarousel" data-bs-slide-to="' + i + '"' + (i ? "" : ' class="active" aria-current="true"') + ' aria-label="Adventure ' + (i + 1) + '"></button>';
  }).join(""));

  $("#reviewGrid").html(reviews.map(function (r) {
    return '<div class="col-md-4 reveal"><div class="review"><div class="avatar" style="background:' + r.bg + '">' + r.initial + '</div>' +
      '<div><p>“A real quote from a parent who uses BrightWorld will go here.”</p><strong>Parent name</strong><div class="text-warning">★★★★★</div></div></div></div>';
  }).join(""));

  $("#year").text(new Date().getFullYear());

  /* ---------------- Topic filter ---------------- */
  $("#topicGrid").on("click", ".topic-card", function () {
    var id = $(this).data("topic");
    activeTopic = activeTopic === id ? null : id;
    $(".topic-card").removeClass("active");
    if (activeTopic) $(this).addClass("active");
    renderStories();
    var t = topics.filter(function (x) { return x.id === id; })[0];
    toast(activeTopic ? "Showing " + t.name + " stories" : "Showing all stories");
    $("html, body").animate({ scrollTop: $("#stories").offset().top - 70 }, 500);
  });
  $("#showAllStories").on("click", function () { activeTopic = null; $(".topic-card").removeClass("active"); renderStories(); toast("Showing all stories"); });

  /* ---------------- Rails ---------------- */
  $(".rail-btn").on("click", function () {
    var rail = $($(this).data("rail"))[0], dir = $(this).hasClass("next") ? 1 : -1;
    rail.scrollBy({ left: dir * rail.clientWidth * 0.9, behavior: "smooth" });
  });
  $("#storyRail").on("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); this.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * this.clientWidth * 0.9, behavior: "smooth" }); }
  });

  /* ---------------- Story reader ---------------- */
  var storyModal = new bootstrap.Modal("#storyModal"), cur = { s: 0, p: 0 };
  function showPage() {
    var s = stories[cur.s];
    $("#storyPage").text(s.pages[cur.p]);
    $("#storyCount").text("Page " + (cur.p + 1) + " of " + s.pages.length);
    $("#storyPrev").prop("disabled", cur.p === 0);
    $("#storyNext").text(cur.p === s.pages.length - 1 ? "The End ★" : "Next ›");
  }
  function openStory(i) {
    cur = { s: +i, p: 0 };
    $("#storyTitle").text(stories[cur.s].title);
    $("#storyArt").html(storyScene(stories[cur.s].scene));
    showPage(); storyModal.show();
  }
  $(document).on("click", "[data-story]", function () { openStory($(this).data("story")); });
  $("#storyPrev").on("click", function () { if (cur.p > 0) { cur.p--; showPage(); } });
  $("#storyNext").on("click", function () {
    if (cur.p < stories[cur.s].pages.length - 1) { cur.p++; showPage(); } else { storyModal.hide(); toast("Great reading! You finished “" + stories[cur.s].title + "”"); }
  });

  /* ---------------- Games ---------------- */
  var gameModal = new bootstrap.Modal("#gameModal");
  var scienceBank = [
    { q: "Which planet do we live on?", a: "Earth", o: ["Mars", "Earth", "Venus", "Jupiter"] },
    { q: "What do plants need to grow?", a: "Sunlight", o: ["Sunlight", "Sand", "Plastic", "Noise"] },
    { q: "Ice is water that is…", a: "Frozen", o: ["Boiling", "Frozen", "Windy", "Sticky"] },
    { q: "Which animal can fly?", a: "Bird", o: ["Fish", "Cat", "Bird", "Snail"] },
    { q: "What gives us daylight?", a: "The Sun", o: ["The Moon", "The Sun", "Clouds", "Rain"] }
  ];
  function makeQuestion(id, n) {
    if (id === "math") {
      var x = 1 + Math.floor(Math.random() * 9), y = 1 + Math.floor(Math.random() * 9), ans = x + y, opts = [ans];
      while (opts.length < 4) { var w = ans + Math.floor(Math.random() * 7) - 3; if (w > 0 && opts.indexOf(w) < 0) opts.push(w); }
      return { q: x + " + " + y + " = ?", a: String(ans), o: shuffle(opts).map(String) };
    }
    if (id === "abc") {
      var L = "ABCDEFGHIJKLMNOPQRSTUVWXY", k = Math.floor(Math.random() * 24), right = L[k + 1], o = [right];
      while (o.length < 4) { var c = L[Math.floor(Math.random() * L.length)]; if (o.indexOf(c) < 0) o.push(c); }
      return { q: "What comes after " + L[k] + "?", a: right, o: shuffle(o) };
    }
    var s = scienceBank[n % scienceBank.length];
    return { q: s.q, a: s.a, o: shuffle(s.o) };
  }
  function startQuiz(g) {
    var round = 0, score = 0, total = 5, order = shuffle([0, 1, 2, 3, 4]);
    function draw() {
      if (round === total) {
        $("#gameBody").html('<div class="text-center py-3"><svg viewBox="0 0 140 150" width="120" aria-hidden="true"><use href="#fox"/></svg><h3 class="mt-2">You scored ' + score + ' / ' + total + '!</h3><p>' + (score >= 4 ? "Superstar! ★" : "Nice try — play again to beat your score!") + '</p><button class="btn btn-pill btn-sun" id="again">Play again</button></div>');
        $("#again").on("click", function () { startQuiz(g); }); return;
      }
      var q = makeQuestion(g.id, order[round]);
      $("#gameBody").html('<div class="progress mb-3"><div class="progress-bar" style="width:' + (round / total * 100) + '%"></div></div>' +
        '<p class="text-center fw-bold text-secondary mb-1">Question ' + (round + 1) + ' of ' + total + ' · Score ' + score + '</p>' +
        '<div class="quiz-q mb-3" style="' + (q.q.length > 14 ? "font-size:1.6rem" : "") + '">' + esc(q.q) + '</div><div class="quiz-opts">' +
        q.o.map(function (v) { return '<button data-v="' + esc(v) + '">' + esc(v) + '</button>'; }).join("") + '</div>');
      $(".quiz-opts button").on("click", function () {
        var ok = String($(this).data("v")) === q.a;
        if (ok) score++;
        $(".quiz-opts button").prop("disabled", true).each(function () { if (String($(this).data("v")) === q.a) $(this).addClass("right"); });
        if (!ok) $(this).addClass("wrong");
        round++; setTimeout(draw, 900);
      });
    }
    draw();
  }
  function startMemory() {
    var icons = shuffle(["★", "♥", "●", "▲", "◆", "✿", "★", "♥", "●", "▲", "◆", "✿", "☀", "☾", "☀", "☾"]), open = [], moves = 0, found = 0, lock = false;
    $("#gameBody").html('<p class="text-center fw-bold text-secondary">Find all the pairs! Moves: <span id="moves">0</span></p><div class="mem-grid">' +
      icons.map(function (ic, i) { return '<button class="mem-card" data-i="' + i + '" aria-label="Hidden card"><span class="face">' + ic + '</span></button>'; }).join("") + '</div>');
    $(".mem-card").on("click", function () {
      var $c = $(this); if (lock || $c.hasClass("open") || $c.hasClass("done")) return;
      $c.addClass("open"); open.push($c);
      if (open.length === 2) {
        moves++; $("#moves").text(moves);
        var a = open[0], b = open[1];
        if (icons[a.data("i")] === icons[b.data("i")]) { a.add(b).removeClass("open").addClass("done"); open = []; found++;
          if (found === 8) setTimeout(function () { $("#gameBody").append('<div class="text-center mt-3"><h4>All pairs found in ' + moves + ' moves! ★</h4><button class="btn btn-pill btn-sun" id="again">Play again</button></div>'); $("#again").on("click", startMemory); }, 400);
        } else { lock = true; setTimeout(function () { a.add(b).removeClass("open"); open = []; lock = false; }, 800); }
      }
    });
  }
  function startOrder() {
    var nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), next = 1, t0 = Date.now();
    $("#gameBody").html('<p class="text-center fw-bold text-secondary">Tap the numbers from 1 to 9 as fast as you can! Next: <span id="nextNum">1</span></p><div class="quiz-opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
      nums.map(function (n) { return '<button data-n="' + n + '">' + n + '</button>'; }).join("") + '</div>');
    $(".quiz-opts button").on("click", function () {
      var $b = $(this);
      if (+$b.data("n") === next) { $b.addClass("right").prop("disabled", true); next++; $("#nextNum").text(next);
        if (next === 10) { var secs = ((Date.now() - t0) / 1000).toFixed(1); $("#gameBody").append('<div class="text-center mt-3"><h4>Done in ' + secs + ' seconds! ★</h4><button class="btn btn-pill btn-sun" id="again">Play again</button></div>'); $("#again").on("click", startOrder); }
      } else { $b.addClass("wrong"); setTimeout(function () { $b.removeClass("wrong"); }, 400); }
    });
  }
  function openGame(i) {
    var g = games[i]; $("#gameTitle").text(g.name);
    if (g.type === "quiz") startQuiz(g); else if (g.type === "memory") startMemory(); else startOrder();
    gameModal.show();
  }
  $("#gameGrid").on("click", ".game-card", function () { openGame($(this).data("game")); });
  $("#viewGames").on("click", function () { toast("More games are on the way — try these five!"); });

  /* ---------------- Search ---------------- */
  var index = [].concat(
    topics.map(function (t) { return { label: t.name, kind: "Topic", go: function () { $('.topic-card[data-topic="' + t.id + '"]').trigger("click"); } }; }),
    stories.map(function (s, i) { return { label: s.title, kind: "Story · " + s.tag, go: function () { openStory(i); } }; }),
    games.map(function (g, i) { return { label: g.name, kind: "Game", go: function () { openGame(i); } }; })
  );
  var hits = [];
  function runSearch() {
    var q = $("#searchInput").val().trim().toLowerCase();
    hits = index.filter(function (it) { return !q || (it.label + " " + it.kind).toLowerCase().indexOf(q) > -1 ||
      (it.kind.indexOf("Story") === 0 && stories.some(function (s) { return s.title === it.label && s.pages.join(" ").toLowerCase().indexOf(q) > -1; })); });
    $("#searchResults").html(hits.length ? hits.map(function (h, i) { return '<button class="list-group-item list-group-item-action" data-hit="' + i + '">' + esc(h.label) + '<br><small>' + esc(h.kind) + '</small></button>'; }).join("")
      : '<p class="text-center text-secondary fw-bold">Nothing found — try another word.</p>');
  }
  $("#searchInput").on("input", runSearch);
  $("#searchModal").on("shown.bs.modal", function () { $("#searchInput").trigger("focus"); runSearch(); });
  $("#searchResults").on("click", "[data-hit]", function () {
    var h = hits[$(this).data("hit")];
    bootstrap.Modal.getInstance("#searchModal").hide();
    setTimeout(h.go, 350);
  });

  /* ---------------- Log in / Join ---------------- */
  var mode = "login";
  function setMode(m) {
    mode = m; $("#authError").text("");
    $(".join-only").toggle(m === "join");
    $("#authTitle").text(m === "join" ? "Join the adventure!" : "Welcome back!");
    $("#authSubmit").text(m === "join" ? "Create account" : "Log In");
    $("#authSwitch").text(m === "join" ? "Already a member? Log in" : "New here? Create an account");
  }
  $("[data-bs-target='#authModal']").on("click", function () { setMode($(this).data("mode")); });
  $("#authSwitch").on("click", function (e) { e.preventDefault(); setMode(mode === "join" ? "login" : "join"); });
  var emailOk = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
  $("#authForm").on("submit", function (e) {
    e.preventDefault();
    var email = $("#fEmail").val().trim(), pass = $("#fPass").val();
    if (mode === "join" && !$("#fName").val().trim()) return $("#authError").text("Please enter the parent's name.");
    if (!emailOk(email)) return $("#authError").text("Please enter a valid email address.");
    if (pass.length < 6) return $("#authError").text("Password needs at least 6 characters.");
    bootstrap.Modal.getInstance("#authModal").hide(); this.reset();
    toast(mode === "join" ? "Account form complete! (Demo — connect a server to save accounts.)" : "Logged in! (Demo — connect a server for real accounts.)");
  });

  /* ---------------- Email forms ---------------- */
  $("#notifyForm, #newsForm").on("submit", function (e) {
    e.preventDefault();
    var $in = $(this).find("input");
    if (!emailOk($in.val().trim())) { $in.addClass("is-invalid").trigger("focus"); toast("Please enter a valid email address"); return; }
    $in.removeClass("is-invalid").val("");
    toast("Thanks! You're on the list. (Demo form — connect your email service.)");
  });
  $(".soon").on("click", function (e) { e.preventDefault(); toast("This page is coming soon!"); });

  /* ---------------- Scroll effects ---------------- */
  var $nav = $("#mainNav"), $top = $("#toTop"), sections = ["home", "explore", "stories", "games", "about"];
  function onScroll() {
    var y = $(window).scrollTop();
    $nav.toggleClass("scrolled", y > 10);
    $top.toggle(y > 600);
    var current = "home";
    sections.forEach(function (id) { var $s = $("#" + id); if ($s.length && $s.offset().top - 120 <= y) current = id; });
    $(".site-nav .nav-link").removeClass("active").filter('[href="#' + current + '"]').addClass("active");
  }
  $(window).on("scroll", onScroll); onScroll();
  $top.on("click", function () { $("html, body").animate({ scrollTop: 0 }, 500); });
  $(".site-nav .nav-link").on("click", function () { var c = bootstrap.Collapse.getInstance("#navMenu"); if (c) c.hide(); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { $(en.target).addClass("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $(".reveal").each(function () { io.observe(this); });
  } else { $(".reveal").addClass("in"); }
});
