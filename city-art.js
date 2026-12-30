/* Живая иллюстрация города: акварельная гавань как фон карты города */
(function(){
  if(window.__paintedHarborInjected) return;
  window.__paintedHarborInjected = true;
  const IW = 1402, IH = 1122;
  const img = new Image();
  let ready = false;
  img.onload = function(){
    ready = true;
    try { if (typeof WIN !== "undefined" && WIN.open && WIN.tab === "map" && typeof renderWin === "function") renderWin(); } catch(e){}
  };
  img.src = "assets/harbor.jpg";

  const SPOTS = [
    {tab:"hall",   label:"Мэрия",   x:820, y:10,  w:300, h:420, lx:965,  ly:120},
    {tab:"tavern", label:"Таверна", x:565, y:300, w:290, h:190, lx:710,  ly:360},
    {tab:"market", label:"Рынок",   x:560, y:490, w:640, h:270, lx:880,  ly:600},
    {tab:"yard",   label:"Верфь",   x:270, y:150, w:360, h:260, lx:450,  ly:260},
    {tab:"yard",   label:"Корабли", x:30,  y:330, w:440, h:520, lx:240,  ly:620},
    {tab:"pax",    label:"Пристань",x:700, y:700, w:340, h:400, lx:880,  ly:900},
    {tab:"ware",   label:"Склад",   x:1120,y:760, w:230, h:180, lx:1235, ly:830}
  ];

  function plaque(c, text, x, y){
    c.save();
    c.font = "bold 26px Palatino Linotype, Georgia, serif";
    const w = c.measureText(text).width + 34, h = 40;
    c.fillStyle = "rgba(251,245,232,0.92)";
    c.strokeStyle = "#5c3417"; c.lineWidth = 3;
    c.beginPath(); c.roundRect(x - w/2, y - h/2, w, h, 10); c.fill(); c.stroke();
    c.fillStyle = "#3b1d07"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(text, x, y + 1);
    c.restore();
  }

  const orig = window.__cityCanvas;
  if (typeof orig !== "function") return;
  let cache = null;
  window.__cityCanvas = function(i, opt){
    if (!ready) return orig.apply(this, arguments);
    try {
      if (!cache) {
        const cv = document.createElement("canvas");
        cv.width = IW; cv.height = IH; cv.lw = IW; cv.lh = IH;
        const c = cv.getContext("2d");
        c.drawImage(img, 0, 0, IW, IH);
        SPOTS.forEach(s => plaque(c, s.label, s.lx, s.ly));
        cv.hits = SPOTS.map(s => ({x:s.x, y:s.y, w:s.w, h:s.h, tab:s.tab, label:s.label}));
        cache = cv;
      }
      return cache;
    } catch(e) { return orig.apply(this, arguments); }
  };
})();
