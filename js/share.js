/* MODUL: menyalin teks ucapan ke clipboard */
window.Kartu = window.Kartu || {};
Kartu.share = {
  copy: function(text, ok, fail){
    try{
      if(navigator.clipboard && navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok, fail)}else{fail()}
    }catch(e){fail()}
  }
};
