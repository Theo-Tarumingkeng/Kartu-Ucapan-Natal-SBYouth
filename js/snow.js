/* MODUL: salju di dalam kartu */
window.Kartu = window.Kartu || {};
Kartu.snow = (function(){
  function start(card, cv, count){
    var cx = cv.getContext("2d"), flakes = [];
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function fit(){cv.width = card.clientWidth; cv.height = card.clientHeight}
    function seed(){
      flakes = [];
      for(var i = 0; i < count; i++){flakes.push({x:Math.random()*cv.width, y:Math.random()*cv.height, r:1+Math.random()*2.6, s:.3+Math.random()*.9, d:Math.random()*6})}
    }
    function draw(){
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.fillStyle = "rgba(255,255,255,.85)";
      flakes.forEach(function(f){
        cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.3); cx.fill();
        if(!reduce){f.y += f.s; f.d += .02; f.x += Math.sin(f.d) * .4; if(f.y > cv.height + 5){f.y = -5; f.x = Math.random() * cv.width}}
      });
      if(!reduce){requestAnimationFrame(draw)}
    }
    function refit(){fit(); seed(); if(reduce){draw()}}
    fit(); seed(); draw();
    window.addEventListener("resize", refit);
    if(window.ResizeObserver){new ResizeObserver(function(){if(cv.width !== card.clientWidth || cv.height !== card.clientHeight){refit()}}).observe(card)}
  }
  return {start: start};
})();
