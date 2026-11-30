/* APLIKASI: menyambungkan modul dengan halaman. Tidak ada data atau gaya di sini. */
(function(){
  var K = Kartu, cfg = K.config, verses = K.verses;
  var el = function(i){return document.getElementById(i)};
  var v1 = el("v1"), v2 = el("v2"), nama = el("nama"), cur = 0;
  function clean(v){return v.trim().replace(/\s+/g, " ")}

  function show(n){
    var v = n === 1 ? v1 : v2;
    v1.hidden = n !== 1; v2.hidden = n !== 2;
    v.classList.remove("enter"); void v.offsetWidth; v.classList.add("enter");
    el(n === 1 ? "t1" : "t2").focus({preventScroll:true});
    window.scrollTo(0, 0);
  }

  function renderVerse(anim){
    var v = verses[cur];
    el("vtext").textContent = "“" + v.t + "”";
    el("vref").textContent = v.k + " (TB)";
    if(anim){var x = el("verse"); x.classList.remove("go"); void x.offsetWidth; x.classList.add("go")}
  }

  function buildChips(){
    var box = el("chips");
    verses.forEach(function(v, i){
      var b = document.createElement("button");
      b.className = "chip"; b.textContent = v.k; b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function(){
        cur = i;
        box.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed", c === b ? "true" : "false")});
        renderVerse(true);
      });
      box.appendChild(b);
    });
  }

  function buka(){
    var n = clean(nama.value);
    if(!n){el("err").textContent = "Tulis namamu dulu ya."; nama.focus(); return}
    el("err").textContent = ""; el("toast").textContent = "";
    K.nameAnim.reset(); K.nameAnim.render(el("out"), n);
    el("from").textContent = cfg.pengirim ? "Dengan kasih, " + cfg.pengirim : "Dengan kasih";
    renderVerse(false);
    show(2);
    K.music.start();
  }

  function salin(){
    var v = verses[cur], t = el("toast");
    var text = "Selamat Natal, " + clean(nama.value) + "!\n\n“" + v.t + "”\n" + v.k + " (TB)\n\nDengan kasih" + (cfg.pengirim ? ", " + cfg.pengirim : "");
    K.share.copy(text,
      function(){t.textContent = "Ucapan tersalin."},
      function(){t.textContent = "Tidak bisa menyalin otomatis. Tekan lama teks kartu untuk menyalin."});
  }

  el("buka").addEventListener("click", buka);
  nama.addEventListener("keydown", function(e){if(e.key === "Enter"){buka()}});
  nama.addEventListener("input", function(){el("err").textContent = ""});
  el("balik").addEventListener("click", function(){show(1); nama.focus()});
  el("salin").addEventListener("click", salin);

  buildChips(); renderVerse(false);
  K.snow.start(el("card"), el("snow"), cfg.jumlahSalju);

  K.music.init(cfg.musik, cfg.volume);
  el("musik-btn").addEventListener("click", function(){
  var on = K.music.toggle();
  this.setAttribute("aria-pressed", on);
  });
})();
