/* MODUL: menampilkan nama huruf demi huruf */
window.Kartu = window.Kartu || {};
Kartu.nameAnim = (function(){
  var prev = "";
  function reset(){prev = ""}
  function render(box, n){
    var start = (n.indexOf(prev) === 0) ? prev.length : (prev.indexOf(n) === 0 ? n.length : 0);
    box.textContent = "";
    var words = n.split(" "), idx = 0;
    words.forEach(function(w, wi){
      var ws = document.createElement("span");
      ws.style.cssText = "display:inline-block;white-space:nowrap";
      for(var i = 0; i < w.length; i++){
        var c = document.createElement("span");
        c.className = "ch"; c.textContent = w[i];
        if(idx >= start){c.style.animationDelay = (350 + (idx - start) * 60) + "ms"}else{c.style.animation = "none"}
        ws.appendChild(c); idx++;
      }
      box.appendChild(ws);
      if(wi < words.length - 1){box.appendChild(document.createTextNode(" ")); idx++}
    });
    prev = n;
  }
  return {render: render, reset: reset};
})();
