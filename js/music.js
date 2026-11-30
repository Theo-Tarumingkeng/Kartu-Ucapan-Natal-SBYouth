window.Kartu = window.Kartu || {};
Kartu.music = (function(){
  var audio = null, on = true;
  function init(src, vol){
    if(!src) return;
    audio = new Audio(src);
    audio.loop = true;
    audio.volume = vol;
  }
  function start(){
    if(!audio || !on) return;
    var p = audio.play();
    if(p && p.catch){p.catch(function(){})}
  }
  function toggle(){
    if(!audio) return on;
    on = !on;
    if(on){start()}else{audio.pause()}
    return on;
  }
  return {init: init, start: start, toggle: toggle};
})();