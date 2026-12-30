/* Нарисованные города в стиле «закатная гавань» (чистый canvas, без картинок и анимаций) */
(function(){
  if(window.__paintedHarborInjected) return;
  window.__paintedHarborInjected = true;
  const W = 1400, H = 1120;

  function rng(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function hash(s){let h=2166136261;s=String(s);for(let k=0;k<s.length;k++){h^=s.charCodeAt(k);h=Math.imul(h,16777619)}return h>>>0}
  const pick=(R,a)=>a[Math.floor(R()*a.length)];
  function poly(c,pts,fill,stroke,lw){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
  function rect(c,x,y,w,h,fill,stroke,lw){c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.strokeRect(x,y,w,h)}}
  function circ(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill()}
  function glow(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,"rgba(255,190,80,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}

  const PAL = {
    wall:["#e9d4a6","#dcc08a","#e3c99a","#d8b884"], timber:"#4a3322",
    roof:["#b5532e","#a64a28","#c2603a","#9c4426"], roofDark:"#7a331c",
    stone:["#b9ad94","#a89c84","#c4b89e"], brick:["#a8503a","#9a4630","#b35c42"],
    win:"#ffd27a", winDark:"#5a3a22", slate:"#5b6270"
  };

  function sky(c, R){
    const g=c.createLinearGradient(0,0,0,170);
    g.addColorStop(0,"#f2b36a");g.addColorStop(.55,"#f7c98a");g.addColorStop(1,"#fbe0aa");
    c.fillStyle=g;c.fillRect(0,0,W,170);
    glow(c,230,125,170,"rgba(255,235,170,.95)");circ(c,230,125,26,"#fff3c4");
    for(let k=0;k<7;k++){const x=R()*W,y=20+R()*90,w=120+R()*160;
      c.fillStyle="rgba(255,226,190,.75)";
      for(let q=0;q<5;q++){c.beginPath();c.ellipse(x+q*w/6,y+Math.sin(q*2)*8,w/5,16,0,0,7);c.fill()}}
  }

  function sea(c, R){
    const g=c.createLinearGradient(0,150,0,H);
    g.addColorStop(0,"#f0b777");g.addColorStop(.12,"#3b7f9a");g.addColorStop(.5,"#1f5a73");g.addColorStop(1,"#12384a");
    c.fillStyle=g;c.fillRect(0,150,W,H-150);
    const sg=c.createLinearGradient(0,150,0,H);
    for(let k=0;k<420;k++){
      const y=155+Math.pow(R(),1.4)*(H-160),x=R()*W*.62;
      const near=Math.max(0,1-Math.abs(x-230)/260);
      const a=(.12+.5*near*(1-(y-150)/900));
      c.fillStyle="rgba(255,214,130,"+Math.max(.05,a).toFixed(2)+")";
      c.fillRect(x,y,8+R()*16,2);
    }
    c.strokeStyle="rgba(255,255,255,.18)";c.lineWidth=1.5;
    for(let k=0;k<70;k++){const x=R()*W*.6,y=200+R()*(H-260);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+8,y-5,x+18,y);c.stroke()}
  }

  function hill(c, R, snow, era){
    const g=c.createLinearGradient(0,100,0,300);
    g.addColorStop(0,snow?"#dfe8ea":"#6f8f4f");g.addColorStop(1,snow?"#b8c6c8":"#4f7340");
    poly(c,[[560,160],[760,110],[1000,95],[1400,70],[1400,330],[560,330]],g);
    for(let k=0;k<46;k++){const x=640+R()*760,y=100+R()*200,s=10+R()*14;
      circ(c,x,y,s,snow?"#c9d6d6":pick(R,["#3f6a35","#4d7a3c","#5b8a43"]))}
    poly(c,[[610,150],[640,115],[670,115],[700,150]],"#8f836d");rect(c,622,100,34,40,"#a99d85");
    poly(c,[[618,100],[639,72],[660,100]],PAL.slate);
  }

  function windmill(c,x,y){
    poly(c,[[x-18,y],[x-11,y-60],[x+11,y-60],[x+18,y]],"#ddd0b4","#6f5a40",1.5);
    poly(c,[[x-14,y-60],[x,y-84],[x+14,y-60]],"#7a4a2a");
    c.strokeStyle="#5a3f28";c.lineWidth=3;
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(d=>{c.beginPath();c.moveTo(x,y-62);c.lineTo(x+d[0]*54,y-62+d[1]*54);c.stroke();
      c.fillStyle="rgba(240,230,205,.9)";c.fillRect(Math.min(x+d[0]*24,x+d[0]*52)-4,Math.min(y-62+d[1]*24,y-62+d[1]*52)-4,10,10)});
  }

  let FX=null;
  function windowsAt(c,x,y,w,h,cols,rows,lit,R){
    const gw=w/cols,gh=h/rows;
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const on=lit&&R()<.82,wx=x+i*gw+gw*.2,wy=y+j*gh+gh*.2,ww=gw*.6,wh=gh*.6;
      if(on){glow(c,wx+ww/2,wy+wh/2,ww*1.1,"rgba(255,200,100,.45)");if(FX&&FX.win.length<90&&R()<.35)FX.win.push([wx+ww/2,wy+wh/2,ww])}
      rect(c,wx,wy,ww,wh,on?PAL.win:PAL.winDark,"#4a3322",1.2);
    }
  }

  function tiles(c,pts,R,col){
    poly(c,pts,col,"#6a2c16",1.4);
    c.save();c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
    const minY=Math.min(...pts.map(p=>p[1])),maxY=Math.max(...pts.map(p=>p[1])),minX=Math.min(...pts.map(p=>p[0])),maxX=Math.max(...pts.map(p=>p[0]));
    c.strokeStyle="rgba(70,24,10,.35)";c.lineWidth=1;
    for(let y=minY;y<maxY;y+=7){c.beginPath();c.moveTo(minX,y);c.lineTo(maxX,y);c.stroke()}
    for(let y=minY,r=0;y<maxY;y+=7,r++)for(let x=minX+(r%2)*6;x<maxX;x+=12){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+7);c.stroke()}
    const g=c.createLinearGradient(minX,0,maxX,0);g.addColorStop(0,"rgba(255,200,120,.25)");g.addColorStop(1,"rgba(60,20,10,.22)");
    c.fillStyle=g;c.fillRect(minX,minY,maxX-minX,maxY-minY);
    c.restore();
  }

  function house(c,x,b,w,h,R,o){
    const era=o.era,snow=o.snow;
    const wall=pick(R,PAL.wall),sideW=w*.32,rh=h*.55;
    if(era>=3){
      const col=pick(R,PAL.brick),hh=h*(1.2+R()*.9);
      rect(c,x,b-hh,w,hh,col,"#4a2a20",1.5);
      poly(c,[[x+w,b-hh],[x+w+sideW*.6,b-hh-8],[x+w+sideW*.6,b-8],[x+w,b]],"#7c3a2a");
      windowsAt(c,x+4,b-hh+6,w-8,hh-14,Math.max(2,Math.floor(w/22)),Math.floor(hh/24),o.lit,R);
      rect(c,x-3,b-hh-6,w+6,7,"#5b4a40");
      return;
    }
    rect(c,x,b-h,w,h,wall,PAL.timber,2);
    poly(c,[[x+w,b-h],[x+w+sideW,b-h-10],[x+w+sideW,b-10],[x+w,b]],"#b49968",PAL.timber,1.5);
    c.strokeStyle=PAL.timber;c.lineWidth=3;
    c.beginPath();c.moveTo(x,b-h*.5);c.lineTo(x+w,b-h*.5);c.moveTo(x+w*.5,b-h);c.lineTo(x+w*.5,b);c.moveTo(x+w*.25,b-h);c.lineTo(x+w*.5,b-h*.5);c.moveTo(x+w*.75,b-h);c.lineTo(x+w*.5,b-h*.5);c.stroke();
    const cols=Math.max(2,Math.floor(w/26));
    windowsAt(c,x+4,b-h+8,w-8,h*.4,cols,1,o.lit,R);
    windowsAt(c,x+4,b-h*.47,w*.5,h*.4,Math.max(1,cols-1),1,o.lit,R);
    rect(c,x+w*.62,b-h*.4,w*.2,h*.4,"#5a3a22",PAL.timber,1.5);
    const rc=snow?"#e8eef0":pick(R,PAL.roof);
    const ov=8;
    tiles(c,[[x-ov,b-h],[x+w/2,b-h-rh],[x+w+ov,b-h]],R,rc);
    tiles(c,[[x+w+ov,b-h],[x+w/2,b-h-rh],[x+w/2+sideW+8,b-h-rh-10],[x+w+sideW+ov,b-h-10]],R,snow?"#cfdadd":"#8e3c20");
    if(R()<.7){if(FX&&FX.chim.length<14)FX.chim.push([x+w*.15+6,b-h-rh*.8-4]);rect(c,x+w*.15,b-h-rh*.8,12,rh*.55,"#8a7a62","#4a3a2a",1);rect(c,x+w*.15-2,b-h-rh*.8-4,16,5,"#6a5a46")}
    if(w>70&&R()<.8){rect(c,x+w*.3,b-h-rh*.55,20,18,wall,PAL.timber,1.5);poly(c,[[x+w*.3-3,b-h-rh*.55],[x+w*.3+10,b-h-rh*.55-14],[x+w*.3+23,b-h-rh*.55]],rc,"#6a2c16",1)}
  }

  function hall(c,x,b,era,lit){
    const w=170,h=150;
    rect(c,x-w/2,b-h,w,h,"#c8b896","#5a4a36",2);
    poly(c,[[x+w/2,b-h],[x+w/2+46,b-h-12],[x+w/2+46,b-12],[x+w/2,b]],"#a89870","#5a4a36",1.5);
    tiles(c,[[x-w/2-6,b-h],[x,b-h-72],[x+w/2+6,b-h]],()=>.5,PAL.slate);
    rect(c,x-26,b-h-190,52,150,"#cdbd9b","#5a4a36",2);
    poly(c,[[x-34,b-h-190],[x,b-h-270],[x+34,b-h-190]],PAL.slate,"#3a3f4a",1.5);
    rect(c,x-8,b-h-170,16,34,lit?PAL.win:PAL.winDark,"#3a2a1a",1.5);
    circ(c,x,b-h-120,10,"#f3ead0");c.strokeStyle="#3a2a1a";c.lineWidth=1.5;c.beginPath();c.moveTo(x,b-h-120);c.lineTo(x,b-h-127);c.moveTo(x,b-h-120);c.lineTo(x+5,b-h-120);c.stroke();
    for(let k=0;k<4;k++){const wx=x-w/2+16+k*40;rect(c,wx,b-h+18,20,44,lit?PAL.win:PAL.winDark,"#3a2a1a",1.5)}
    rect(c,x-16,b-56,32,56,"#5a3a22","#2e1d10",2);
    rect(c,x-60,b-h+70,26,50,"#2c4a8a","#d9b44a",2);
    rect(c,x+34,b-h+70,26,50,"#2c4a8a","#d9b44a",2);
  }

  function tent(c,x,y,w,col){
    const h=24;
    rect(c,x+4,y,4,34,"#4a3322");rect(c,x+w-8,y,4,34,"#4a3322");
    for(let k=0;k<6;k++){const sx=x+k*w/6;poly(c,[[sx,y],[sx+w/6,y],[sx+w/6,y+h*.7],[sx,y+h*.7]],k%2?"#f4ecd8":col)}
    poly(c,[[x-4,y],[x+w+4,y],[x+w/2,y-14]],col,"#4a3322",1);
    rect(c,x+6,y+h*.7+6,w-12,12,"#8a5a30","#4a3322",1);
    circ(c,x+w*.3,y+h*.7+4,5,"#d9a43a");circ(c,x+w*.55,y+h*.7+4,5,"#b5532e");circ(c,x+w*.78,y+h*.7+4,5,"#6a9a40");
  }

  function fountain(c,x,y){
    c.fillStyle="#9a8e78";c.beginPath();c.ellipse(x,y,64,24,0,0,7);c.fill();
    c.fillStyle="#3f8aa0";c.beginPath();c.ellipse(x,y-3,54,18,0,0,7);c.fill();
    rect(c,x-12,y-60,24,50,"#b9ad94","#5a4a36",1.5);
    circ(c,x,y-68,10,"#c8bca0");rect(c,x-5,y-110,10,40,"#6d7d5a");circ(c,x,y-116,9,"#6d7d5a");
  }

  function person(c,x,y,R){
    const col=pick(R,["#7a3a2a","#2e5a7a","#4a6a3a","#8a6a2a","#6a3a6a"]);
    poly(c,[[x-4,y],[x-5,y-14],[x+5,y-14],[x+4,y]],col);circ(c,x,y-18,3.2,"#e8c8a0");rect(c,x-5,y-24,10,3,"#3a2a1a");
  }

  function crate(c,x,y,s){rect(c,x,y,s,s,"#9a7040","#4a3322",1.5);c.strokeStyle="#4a3322";c.beginPath();c.moveTo(x,y);c.lineTo(x+s,y+s);c.moveTo(x+s,y);c.lineTo(x,y+s);c.stroke()}
  function barrel(c,x,y){c.fillStyle="#8a5a30";c.beginPath();c.ellipse(x,y,10,6,0,0,7);c.fill();rect(c,x-10,y-18,20,18,"#8a5a30","#4a3322",1.2);c.fillStyle="#a8743c";c.beginPath();c.ellipse(x,y-18,10,5,0,0,7);c.fill();c.strokeStyle="#3a2a1a";c.strokeRect(x-10,y-12,20,2)}

  function crane(c,x,y){
    c.strokeStyle="#4a3322";c.lineWidth=7;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+20,y-190);c.moveTo(x+60,y);c.lineTo(x+30,y-190);c.stroke();
    c.lineWidth=9;c.beginPath();c.moveTo(x+30,y-170);c.lineTo(x-90,y-250);c.stroke();
    c.lineWidth=2;c.beginPath();c.moveTo(x-90,y-250);c.lineTo(x-90,y-150);c.stroke();
    c.fillStyle="#6a4a2a";c.beginPath();c.ellipse(x-90,y-138,18,14,0,0,7);c.fill();
    rect(c,x-6,y-60,70,60,"#7a5a38","#4a3322",2);
    windowsAt(c,x,y-50,58,30,2,1,true,()=>0);
  }

  function ship(c,x,y,s,big){
    const R=rng(hash("ship"+x+y));
    c.save();c.translate(x,y);c.scale(s,s);
    const hull=c.createLinearGradient(0,-20,0,60);hull.addColorStop(0,"#7a5430");hull.addColorStop(1,"#3e2814");
    poly(c,[[-170,-10],[170,-10],[150,50],[100,76],[-110,76],[-160,40]],hull,"#2a1a0c",3);
    for(let k=0;k<11;k++)rect(c,-150+k*28,10,16,10,"#ffcf72","#3a2412",1.2),0;
    rect(c,-165,-30,70,22,"#6a4826","#2a1a0c",2);
    c.strokeStyle="#4a3322";c.lineWidth=7;
    [[-70],[10],[90]].forEach(m=>{c.beginPath();c.moveTo(m[0],-10);c.lineTo(m[0],-250+(m[0]===10?-30:0));c.stroke()});
    [[-70,-200,90,110],[10,-250,110,140],[90,-190,80,100]].forEach(q=>{
      poly(c,[[q[0]-q[2],q[1]],[q[0]+q[2],q[1]],[q[0]+q[2]-8,q[1]+q[3]],[q[0]-q[2]+8,q[1]+q[3]]],"#efe0b8","#7a6444",2);
      c.strokeStyle="rgba(120,90,50,.35)";c.lineWidth=1;
      for(let r=1;r<4;r++){c.beginPath();c.moveTo(q[0]-q[2],q[1]+r*q[3]/4);c.lineTo(q[0]+q[2],q[1]+r*q[3]/4);c.stroke()}
    });
    if(big){poly(c,[[-30,-170],[10,-170],[10,-120],[-10,-100],[-30,-120]],"#2d4f8c","#e6c35a",2)}
    poly(c,[[10,-290],[70,-278],[10,-262]],"#c33a2a");
    poly(c,[[160,-10],[260,-50],[262,-44],[165,0]],"#4a3322");
    c.restore();
  }

  function smallBoat(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    poly(c,[[-90,0],[90,0],[70,34],[-70,34]],"#6a4826","#2a1a0c",2.5);
    c.strokeStyle="#4a3322";c.lineWidth=5;c.beginPath();c.moveTo(-20,0);c.lineTo(-20,-170);c.moveTo(35,0);c.lineTo(35,-140);c.stroke();
    poly(c,[[-24,-165],[-24,-20],[-90,-20]],"#efe0b8","#7a6444",1.5);
    poly(c,[[31,-135],[31,-20],[-12,-20]],"#efe0b8","#7a6444",1.5);
    c.restore();
  }

  function farShip(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    poly(c,[[-30,0],[30,0],[22,10],[-24,10]],"#5a3a22");
    c.strokeStyle="#4a3322";c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-40);c.stroke();
    poly(c,[[-2,-38],[-2,-6],[-22,-6]],"#f3e3bc");poly(c,[[3,-36],[3,-6],[20,-6]],"#f3e3bc");
    c.restore();
  }

  function pier(c){
    poly(c,[[430,600],[800,760],[760,830],[380,660]],"#8a6038","#3a2412",2.5);
    c.strokeStyle="rgba(50,30,14,.5)";c.lineWidth=1.5;
    for(let k=0;k<12;k++){const t=k/12;c.beginPath();c.moveTo(430+370*t-30*t,600+160*t);c.lineTo(380+380*t,660+170*t);c.stroke()}
    for(let k=0;k<6;k++){const t=k/5;rect(c,380+t*370,640+t*180,10,50,"#4a3322")}
    poly(c,[[300,330],[560,330],[580,390],[300,390]],"#7a5430","#3a2412",2);
    for(let k=0;k<7;k++)rect(c,310+k*38,380,8,44,"#4a3322");
  }

  function quay(c){
    poly(c,[[300,350],[440,540],[1050,830],[1400,960],[1400,1010],[1030,880],[420,590],[260,380]],"#8f8672","#4a4234",2.5);
    c.strokeStyle="rgba(60,50,36,.4)";c.lineWidth=1.5;
    for(let k=0;k<30;k++){const t=k/30;c.beginPath();c.moveTo(420+t*980,590+t*420);c.lineTo(440+t*960,540+t*420);c.stroke()}
  }

  function plaza(c,R,snow){
    const g=c.createLinearGradient(500,440,1200,820);
    g.addColorStop(0,snow?"#d9d6cc":"#d3b887");g.addColorStop(1,snow?"#c0bdb2":"#b99a68");
    poly(c,[[520,440],[1400,440],[1400,970],[1050,830],[420,545],[340,380]],g);
    c.strokeStyle="rgba(90,66,36,.28)";c.lineWidth=1;
    for(let k=0;k<160;k++){const x=520+R()*880,y=450+R()*480;c.beginPath();c.ellipse(x,y,9,5,0,0,7);c.stroke()}
  }

  function trees(c,R,snow){
    for(let k=0;k<10;k++){const x=1250+R()*140,y=900+R()*160;
      rect(c,x-3,y-20,6,22,"#4a3322");circ(c,x,y-34,18,snow?"#cfdede":pick(R,["#3f6a35","#4d7a3c"]));}
  }

  function draw(c,i,era,lit){
    const P=(typeof PORTS!=="undefined"&&PORTS[i])||{n:"x",lat:40,wealth:30};
    const R=rng(hash(P.n0||P.n));
    let mo=6;try{mo=dateOf(S.day).m%12+1}catch(e){}
    const lat=Math.abs(P.lat||0),snow=(lat>52&&![6,7,8].includes(mo))||(lat>40&&[12,1,2].includes(mo));
    const wealth=P.wealth||30,rich=wealth>45;
    const o={era,snow,lit};
    sky(c,R);sea(c,R);
    farShip(c,330,150,1.1);farShip(c,520,165,.8);farShip(c,150,180,1.3);
    hill(c,R,snow,era);
    if(era<2)windmill(c,1300,185);
    else{if(FX)FX.chim.push([1301,64]);rect(c,1290,70,22,120,"#7a3a2a","#3a1a10",2);rect(c,1286,64,30,8,"#5a2a1a");rect(c,1250,140,100,50,"#9a4630","#3a1a10",2);}
    plaza(c,R,snow);quay(c);pier(c);
    crane(c,440,420);
    // задний ряд домов
    const back=[];
    for(let x=560;x<1400;x+=92+R()*26)back.push([x,300+R()*14,70+R()*22,70+R()*26]);
    back.sort((a,b)=>a[1]-b[1]).forEach(h=>house(c,h[0],h[1]+110,h[2],h[3],R,o));
    hall(c,880,330,era,lit);
    // средний ряд
    const mid=[[565,420],[665,440],[1010,400],[1110,415],[1215,430],[1310,445]];
    mid.forEach(m=>house(c,m[0],m[1]+90+R()*10,86+R()*22,90+R()*22,R,o));
    // рынок
    const stalls=[[560,520,"#e0a83a"],[650,570,"#3f6fa8"],[770,640,"#b5321e"],[1040,560,"#3f8a4a"],[1090,640,"#3f8a4a"],[910,520,"#b5321e"],[620,640,"#e0a83a"]];
    fountain(c,930,640);
    stalls.forEach(s=>tent(c,s[0],s[1],86,s[2]));
    for(let k=0;k<(rich?60:36);k++){const x=520+R()*560,y=500+R()*270;if(y>560+(x-520)*.52)continue;person(c,x,y,R)}
    // правый ряд домов
    [[1230,560],[1250,700],[1240,860]].forEach(m=>house(c,m[0],m[1]+110,150,130,R,o));
    // грузы
    for(let k=0;k<7;k++){crate(c,1090+k%3*38,830+Math.floor(k/3)*10-k*3,34);}
    for(let k=0;k<5;k++)barrel(c,960+k*26,880+k*8);
    for(let k=0;k<5;k++)crate(c,560+k*30,670+k*14,26);
    trees(c,R,snow);
    ship(c,230,640,1.15,true);
    smallBoat(c,930,985,1);
    // чайки (статичные)
    c.strokeStyle="#fff";c.lineWidth=2.5;
    [[300,300],[160,880],[640,1010],[700,950],[1130,930]].forEach(g=>{c.beginPath();c.moveTo(g[0]-12,g[1]);c.quadraticCurveTo(g[0]-5,g[1]-8,g[0],g[1]);c.quadraticCurveTo(g[0]+5,g[1]-8,g[0]+12,g[1]);c.stroke()});
    const v=c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*.85);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(40,20,8,.35)");c.fillStyle=v;c.fillRect(0,0,W,H);
  }

  const SPOTS = [
    {tab:"hall",   label:"Мэрия",    x:790,  y:40,  w:200, h:300, lx:880,  ly:150},
    {tab:"tavern", label:"Таверна",  x:560,  y:330, w:220, h:180, lx:660,  ly:400},
    {tab:"market", label:"Рынок",    x:540,  y:500, w:640, h:270, lx:830,  ly:700},
    {tab:"yard",   label:"Верфь",    x:330,  y:140, w:300, h:300, lx:450,  ly:290},
    {tab:"yard",   label:"Корабли",  x:40,   y:330, w:380, h:520, lx:230,  ly:700},
    {tab:"pax",    label:"Пристань", x:400,  y:600, w:400, h:240, lx:560,  ly:760},
    {tab:"ware",   label:"Склад",    x:1060, y:800, w:260, h:170, lx:1190, ly:990}
  ];
  function plaque(c,text,x,y){
    c.save();c.font="bold 26px Palatino Linotype, Georgia, serif";
    const w=c.measureText(text).width+34,h=40;
    c.fillStyle="rgba(251,245,232,.94)";c.strokeStyle="#5c3417";c.lineWidth=3;
    c.beginPath();if(c.roundRect)c.roundRect(x-w/2,y-h/2,w,h,10);else c.rect(x-w/2,y-h/2,w,h);c.fill();c.stroke();
    c.fillStyle="#3b1d07";c.textAlign="center";c.textBaseline="middle";c.fillText(text,x,y+1);c.restore();
  }

  const cache={};let lastCv=null;
  window.__paintCity = function(i, era, lit){
    const cv=document.createElement("canvas");cv.width=W;cv.height=H;cv.lw=W;cv.lh=H;
    const c=cv.getContext("2d");FX={chim:[],win:[]};cv.fx=FX;draw(c,i,era,lit);FX=null;
    SPOTS.forEach(s=>plaque(c,s.label,s.lx,s.ly));
    cv.hits=SPOTS.map(s=>({x:s.x,y:s.y,w:s.w,h:s.h,tab:s.tab,label:s.label}));
    return cv;
  };
  window.__cityCanvas = function(i){
    try{
      let era=0;try{era=window.__eraOf(dateOf(S.day).y)}catch(e){}
      const key=[i,era,(PORTS[i]&&PORTS[i].wealth>>3)||0,(function(){try{return dateOf(S.day).m%12}catch(e){return 0}})()].join("|");
      if(cache[key])return cache[key];
      const ks=Object.keys(cache);if(ks.length>6)delete cache[ks[0]];
      return lastCv=cache[key]=window.__paintCity(i,era,true);
    }catch(e){window.__cityErr=e;return null}
  };

  /* ---- живые эффекты порта: отдельный слой, очищается каждый кадр ---- */
  const still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const puffs=[],gulls=[];
  for(let k=0;k<6;k++)gulls.push({x:Math.random()*W,y:140+Math.random()*700,vx:(Math.random()<.5?-1:1)*(.6+Math.random()*.8),ph:Math.random()*6,s:.8+Math.random()*.6});
  const sparks=[];for(let k=0;k<70;k++)sparks.push({x:Math.random()*600,y:170+Math.random()*820,ph:Math.random()*6,sp:.8+Math.random()*1.6});
  let lastT=0,acc=0;
  function fxLoop(t){
    requestAnimationFrame(fxLoop);
    if(still)return;
    const ov=document.getElementById("citymap"),base=document.getElementById("citymapc");
    if(!ov||ov.style.display==="none"||!base||!lastCv||!lastCv.fx)return;
    let fc=document.getElementById("cityfx");
    if(!fc){fc=document.createElement("canvas");fc.id="cityfx";fc.style.pointerEvents="none";ov.appendChild(fc)}
    if(fc.width!==W||fc.height!==H){fc.width=W;fc.height=H}
    fc.style.transformOrigin=base.style.transformOrigin;fc.style.transform=base.style.transform;
    const dt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;
    const c=fc.getContext("2d");c.clearRect(0,0,W,H);
    const fx=lastCv.fx,sec=t/1000;
    // мерцание огней в окнах
    fx.win.forEach((w,k)=>{const a=.25+.2*Math.sin(sec*2.2+k*1.7);const g=c.createRadialGradient(w[0],w[1],0,w[0],w[1],w[2]*1.8);g.addColorStop(0,"rgba(255,210,120,"+a.toFixed(2)+")");g.addColorStop(1,"rgba(255,190,80,0)");c.fillStyle=g;c.beginPath();c.arc(w[0],w[1],w[2]*1.8,0,7);c.fill()});
    // дым из труб
    acc+=dt;
    if(acc>.35){acc=0;fx.chim.forEach(p=>{if(puffs.length<160)puffs.push({x:p[0],y:p[1],r:5,a:.55,vx:8+Math.random()*8,vy:-(18+Math.random()*10)})})}
    for(let k=puffs.length-1;k>=0;k--){const p=puffs[k];p.x+=p.vx*dt+Math.sin(sec*2+k)*.2;p.y+=p.vy*dt;p.r+=7*dt;p.a-=.17*dt;
      if(p.a<=0){puffs.splice(k,1);continue}
      c.fillStyle="rgba(242,236,226,"+p.a.toFixed(2)+")";c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
    // блики на воде
    sparks.forEach(s=>{const a=Math.max(0,Math.sin(sec*s.sp+s.ph));if(a<.3)return;c.fillStyle="rgba(255,226,150,"+(a*.7).toFixed(2)+")";c.fillRect(s.x,s.y,10+a*10,2)});
    // чайки
    c.strokeStyle="#fff";c.lineWidth=2.5;
    gulls.forEach(g=>{g.x+=g.vx*60*dt;g.ph+=dt*7;if(g.x>W+30)g.x=-30;if(g.x<-30)g.x=W+30;
      const f=Math.sin(g.ph)*7*g.s,y=g.y+Math.sin(sec+g.ph*.1)*6;
      c.beginPath();c.moveTo(g.x-13*g.s,y+f*.4);c.quadraticCurveTo(g.x-6*g.s,y-f,g.x,y);c.quadraticCurveTo(g.x+6*g.s,y-f,g.x+13*g.s,y+f*.4);c.stroke()});
    // качание мачт-бликов: лёгкая рябь у борта корабля
    c.strokeStyle="rgba(255,255,255,.45)";c.lineWidth=2;
    for(let k=0;k<5;k++){const x=80+k*80,y=860+Math.sin(sec*1.5+k)*3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+14,y-5,x+30,y);c.stroke()}
  }
  requestAnimationFrame(fxLoop);
})();
