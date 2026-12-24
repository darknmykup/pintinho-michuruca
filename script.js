
/* ============================================================
   PINTINHO MICHURUCA — script
   (blocos comentados pra separar em script.js depois)
   ============================================================ */
(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

var MEMBERS = [
  {name:"ADMIN",        sub:"Pedro · CEO pintinho", role:"True nagi", h:48},
  {name:"Negado",       role:"SSSSSSSSSS",      h:8},
  {name:"Gato",         role:"Rapidinho",          h:140},
  {name:"Fax",          role:"Gordinho Lindo", h:200},
  {name:"Bonitinho",    role:"Come gringa",          h:320},
  {name:"André",        role:"UminekoLandia CO-FOUNDER",     h:222},
  {name:"Islamico",     role:"CEO dos pandas ",     h:165},
  {name:"Jiren",        role:"MAVI SAMA",      h:262},
  {name:"Arthur",       role:"Membro oficial",     h:95},
  {name:"Noda",         role:"Membro oficial",     h:28},
  {name:"Henry",        role:"Irmão do ADMIN",     h:185},
  {name:"Pedrinho Bobs",role:"Cachorro Borracheiro",     h:350},
  {name:"Welton",       role:"Irmão do welisson",     h:120}
];

var toast = document.getElementById("toast"), toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
}

var words = ["Pintinho Michuruca","Crystal","Medal do ADMIN","Discord","Canal de voz","Minezada Braba","PXG × Bastard","Carniçal Peniana"];
var track = document.getElementById("marquee-track"), half = "";
words.forEach(function(w){ half += w + " <b>✦</b> "; });
track.innerHTML = "<span>" + half + "</span><span>" + half + "</span>";

var progress = document.getElementById("progress"), topBtn = document.getElementById("top-btn");
window.addEventListener("scroll", function(){
  var max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  topBtn.classList.toggle("show", scrollY > 700);
}, {passive:true});
topBtn.addEventListener("click", function(){ window.scrollTo({top:0, behavior: reduced ? "auto" : "smooth"}); });

var navLinks = document.querySelectorAll("#nav-links a");
var navObs = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      navLinks.forEach(function(a){ a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
    }
  });
}, {rootMargin:"-40% 0px -55% 0px"});
["atalhos","membros","memoria","partida","hino"].forEach(function(id){
  var s = document.getElementById(id); if(s) navObs.observe(s);
});

var revealObs = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){ e.target.classList.add("in"); revealObs.unobserve(e.target); }
  });
}, {threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){ revealObs.observe(el); });

document.querySelectorAll("[data-count]").forEach(function(el){
  var target = parseInt(el.getAttribute("data-count"), 10);
  if(reduced){ el.textContent = target; return; }
  var start = null;
  function step(t){
    if(!start) start = t;
    var p = Math.min((t - start) / 1300, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});

if(!reduced && matchMedia("(pointer:fine)").matches){
  document.querySelectorAll(".card").forEach(function(card){
    card.addEventListener("pointermove", function(e){
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (x * 100) + "%");
      card.style.setProperty("--my", (y * 100) + "%");
      card.style.transform = "perspective(900px) rotateX(" + ((.5 - y) * 7) + "deg) rotateY(" + ((x - .5) * 9) + "deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave", function(){ card.style.transform = ""; });
  });
}

document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.addEventListener("click", function(){
    var url = btn.getAttribute("data-copy"), name = btn.getAttribute("data-name");
    function done(){ showToast("Link do " + name + " copiado! Cola lá pra quem pediu."); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = url; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }
      catch(e){ showToast(url); }
      ta.remove();
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(done, fallback);
    } else fallback();
  });
});

var grid = document.getElementById("members");
MEMBERS.forEach(function(m){
  var card = document.createElement("article");
  card.className = "member reveal";
  card.style.setProperty("--h", m.h);
  card.dataset.name = m.name;
  var initial = (m.name === "Pedrinho Bobs") ? "PB" : m.name.charAt(0);
  card.innerHTML = '<div class="ava">' + initial + '</div><h3>' + m.name + '</h3><p class="role">' + m.role + '</p>' +
    (m.sub ? '<p class="sub">' + m.sub + '</p>' : '');
  grid.appendChild(card);
  revealObs.observe(card);
});

var search = document.getElementById("member-search"), noResult = document.getElementById("no-result");
function normalize(s){ return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
search.addEventListener("input", function(){
  var q = normalize(search.value.trim()), visible = 0;
  grid.querySelectorAll(".member").forEach(function(card){
    var show = normalize(card.dataset.name).indexOf(q) !== -1;
    card.classList.toggle("hidden", !show);
    if(show) visible++;
  });
  noResult.classList.toggle("show", visible === 0);
});

function burst(anchor){
  if(reduced) return;
  var r = anchor.getBoundingClientRect(), colors = ["#c6f16a","#f2c14e","#ff4d4d","#8b9cf9","#cfa9ff"];
  for(var i = 0; i < 26; i++){
    (function(){
      var p = document.createElement("div");
      p.className = "confetti";
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = (r.left + r.width / 2) + "px";
      p.style.top = (r.top + 10) + "px";
      document.body.appendChild(p);
      var dx = (Math.random() - .5) * 340, dy = -(90 + Math.random() * 190), rot = (Math.random() - .5) * 720;
      p.animate([
        {transform:"translate(0,0) rotate(0deg)", opacity:1},
        {transform:"translate(" + dx + "px," + (dy + 260) + "px) rotate(" + rot + "deg)", opacity:0}
      ], {duration: 950 + Math.random() * 550, easing:"cubic-bezier(.2,.8,.3,1)"}).onfinish = function(){ p.remove(); };
    })();
  }
}

var pickResult = document.getElementById("pick-result"), shuffling = false;
document.getElementById("shuffle-btn").addEventListener("click", function(){
  if(shuffling) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".member:not(.hidden)"));
  if(!cards.length){ showToast("Ninguém visível pra sortear — limpa a busca aí."); return; }
  shuffling = true;
  pickResult.textContent = "Sorteando…";
  var ticks = reduced ? 1 : 16, i = 0, last = null;
  (function tick(){
    if(last) last.classList.remove("picked");
    last = cards[Math.floor(Math.random() * cards.length)];
    last.classList.add("picked");
    i++;
    if(i < ticks){ setTimeout(tick, 55 + i * 14); }
    else{
      shuffling = false;
      var name = last.querySelector("h3").textContent;
      pickResult.textContent = "🎲 O sorteado foi: " + name + "!";
      showToast("Saiu " + name + "! Sem choro, foi o destino.");
      burst(last);
    }
  })();
});

var candles = 0;
var candleBtn = document.getElementById("candle-btn"), candleCount = document.getElementById("candle-count");
candleBtn.addEventListener("click", function(){
  candles++;
  candleBtn.classList.add("lit");
  candleCount.textContent = candles === 1
    ? "1 vela acesa pelo Minezada Braba. Siempre en nuestros corazones."
    : candles + " velas acesas pelo Minezada Braba. Ele tá vendo, pode crer.";
  if(candles === 10) showToast("10 velas! O Minezada Braba virou constelação.");
});

var score = {pxg:0, bastard:0};
var elPxg = document.getElementById("score-pxg"), elBastard = document.getElementById("score-bastard");
var status = document.getElementById("match-status");
function renderScore(bumpEl){
  elPxg.textContent = score.pxg;
  elBastard.textContent = score.bastard;
  if(bumpEl && !reduced){
    bumpEl.classList.add("bump");
    setTimeout(function(){ bumpEl.classList.remove("bump"); }, 340);
  }
  if(score.pxg === score.bastard)
    status.textContent = score.pxg === 0 ? "Apita o árbitro: 0 × 0, tudo igual." : "Empate em " + score.pxg + " × " + score.bastard + ". Coração na boca.";
  else if(score.pxg > score.bastard)
    status.textContent = "PXG na frente! Gato, André e Bonitinho tão voando.";
  else
    status.textContent = "Bastard na frente! Negado, ADMIN, Jiren e Fax mandando no jogo.";
}
function goal(team){
  score[team]++;
  renderScore(team === "pxg" ? elPxg : elBastard);
  showToast(team === "pxg" ? "GOOOL DO PXG! ⚽" : "GOOOL DO BASTARD! ⚽");
  burst(document.querySelector(".vs-badge"));
}
document.getElementById("goal-pxg").addEventListener("click", function(){ goal("pxg"); });
document.getElementById("goal-bastard").addEventListener("click", function(){ goal("bastard"); });
document.getElementById("undo-pxg").addEventListener("click", function(){ score.pxg = Math.max(0, score.pxg - 1); renderScore(); });
document.getElementById("undo-bastard").addEventListener("click", function(){ score.bastard = Math.max(0, score.bastard - 1); renderScore(); });
document.getElementById("reset-score").addEventListener("click", function(){
  score.pxg = 0; score.bastard = 0; renderScore();
  showToast("Placar zerado. Começa tudo de novo.");
});

var audio = document.getElementById("hino-audio");
var playBtn = document.getElementById("play-btn"), playIcon = document.getElementById("play-icon");
var seek = document.getElementById("seek");
var timeNow = document.getElementById("time-now"), timeTotal = document.getElementById("time-total");
var hinoNote = document.getElementById("hino-note");
var eq = document.getElementById("eq"), bars = [];
for(var b = 0; b < 36; b++){
  var bar = document.createElement("i");
  bar.style.height = (12 + Math.random() * 22) + "%";
  eq.appendChild(bar); bars.push(bar);
}
var eqTimer = null;
function eqOn(){
  if(reduced) return;
  eqTimer = setInterval(function(){
    bars.forEach(function(bar){ bar.style.height = (14 + Math.random() * 86) + "%"; });
  }, 170);
}
function eqOff(){
  clearInterval(eqTimer);
  bars.forEach(function(bar){ bar.style.height = (12 + Math.random() * 22) + "%"; });
}
function fmt(s){
  if(!isFinite(s)) return "–:––";
  var m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return m + ":" + (sec < 10 ? "0" : "") + sec;
}
audio.addEventListener("loadedmetadata", function(){ timeTotal.textContent = fmt(audio.duration); });
playBtn.addEventListener("click", function(){
  if(audio.paused){
    audio.play().then(function(){
      playIcon.innerHTML = '<path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/>';
      playBtn.setAttribute("aria-label", "Pausar o hino");
      hinoNote.textContent = "♪ tocando o hino nacional… mão no peito, todo mundo. ♪";
      eqOn();
    }).catch(function(){ showToast("Não consegui tocar o hino agora. Tenta de novo."); });
  } else {
    audio.pause();
    playIcon.innerHTML = '<path d="M7 4.5v15l13-7.5z"/>';
    playBtn.setAttribute("aria-label", "Tocar o hino Carniçal Pentiana");
    hinoNote.textContent = "♪ hino pausado. A nação aguarda. ♪";
    eqOff();
  }
});
audio.addEventListener("timeupdate", function(){
  timeNow.textContent = fmt(audio.currentTime);
  if(audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
});
audio.addEventListener("ended", function(){
  playIcon.innerHTML = '<path d="M7 4.5v15l13-7.5z"/>';
  hinoNote.textContent = "♪ fim do hino. Podem sentar. ♪";
  eqOff();
});
seek.addEventListener("input", function(){
  if(audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
});
})();


/* ============================================================
   NATAL (temporário) — só decoração: neve, luzes e contagem.
   Ativo de 1º/dez a 7/jan; fora disso o site volta ao normal.
   Pra remover de vez: apague este bloco, o bloco NATAL do
   style.css e as inserções NATAL do index.html.
   ============================================================ */
(function(){
  var now=new Date(), m=now.getMonth(), d=now.getDate();
  var active=(m===11)||(m===0&&d<=7);
  if(!active) return;
  document.body.classList.add("festas");

  /* luzes */
  var lights=document.getElementById("xmasLights");
  if(lights){ var n=Math.max(18,Math.floor(innerWidth/46));
    for(var i=0;i<n;i++) lights.appendChild(document.createElement("i")); }

  /* contagem regressiva: Natal, depois Ano Novo */
  var pill=document.getElementById("xmasPill"), label=document.getElementById("xmasCountdown");
  function tick(){
    var t=new Date(), y=t.getFullYear();
    var xmas=new Date(y,11,25), anoNovo=new Date(y+1,0,1);
    var alvo, nome;
    if(t<xmas){alvo=xmas;nome="pro Natal 🎄";}
    else if(t<anoNovo){alvo=anoNovo;nome="pro Ano Novo 🎆";}
    else { if(pill) pill.hidden=true; return; }
    var diff=alvo-t, dias=Math.floor(diff/864e5), h=Math.floor(diff/36e5)%24, min=Math.floor(diff/6e4)%60;
    if(label) label.textContent=(dias>0?("Faltam "+dias+"d "+h+"h "):("Faltam "+h+"h "+min+"m "))+nome;
    if(pill) pill.hidden=false;
  }
  tick(); setInterval(tick,30000);

  /* neve */
  var cv=document.getElementById("snow"); if(!cv) return;
  var ctx=cv.getContext("2d"), W,H,flakes=[];
  var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize(){ W=cv.width=innerWidth; H=cv.height=innerHeight; }
  resize(); addEventListener("resize",resize);
  var N=reduced?0:Math.min(160,Math.floor(innerWidth/9));
  for(var j=0;j<N;j++) flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2.6,s:.4+Math.random()*1.1,ph:Math.random()*6.28,sw:.3+Math.random()*.9});
  (function snow(t){
    ctx.clearRect(0,0,W,H); ctx.fillStyle="rgba(255,255,255,.92)"; ctx.beginPath();
    flakes.forEach(function(f){
      f.y+=f.s; f.x+=Math.sin(t/900+f.ph)*f.sw*.4;
      if(f.y>H+6){f.y=-6;f.x=Math.random()*W;}
      ctx.moveTo(f.x+f.r,f.y); ctx.arc(f.x,f.y,f.r,0,6.29);
    });
    ctx.fill(); requestAnimationFrame(snow);
  })(0);
})();

/* ===== NATAL EXTRA (temporário): árvore, trenó e enfeites pendurados ===== */
(function(){
  if(!document.body.classList.contains("festas")) return;
  var tree=document.createElement("div"); tree.className="xmas-tree"; tree.setAttribute("aria-hidden","true"); tree.textContent="🎄"; document.body.appendChild(tree);
  var sleigh=document.createElement("div"); sleigh.className="xmas-sleigh"; sleigh.setAttribute("aria-hidden","true"); sleigh.textContent="🦌🦌🛷🎅"; document.body.appendChild(sleigh);
  ["left","right"].forEach(function(side){
    var col=document.createElement("div"); col.className="xmas-ornaments "+side; col.setAttribute("aria-hidden","true");
    var icons=["🔴","⭐","🟢","🔔","🟡","🍬","🔵","🎀"];
    icons.forEach(function(ic,i){ var el=document.createElement("i"); el.textContent=ic; el.style.top=(90+i*118)+"px"; el.style.animationDelay=(i*.35)+"s"; col.appendChild(el); });
    document.body.appendChild(col);
  });
  /* letreiro natalino */
  var track=document.getElementById("marquee-track");
  if(track && track.textContent.indexOf("Feliz Natal")===-1){
    track.innerHTML += "<span> 🎄 Feliz Natal ❄ Feliz Ano Novo 🎆 </span>".repeat(4);
  }
})();
