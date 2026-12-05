/*! Kutsal Rehber — Ücretsiz Namaz Sureleri & Duaları Dokun-Ezberle Widget v1.0 | CC BY 4.0 | https://kutsalrehber.com */
(function(){
  var el = document.getElementById("kutsalrehber-sure-ezber-widget");
  if (!el) return;
  var apiUrl = "https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/v1/namaz/namaz-sureleri-ve-dualari.json";
  fetch(apiUrl).then(function(r){ return r.json(); }).then(function(d){
    var idx = 5; // Varsayilan: Kevser Suresi
    var gizli = false;
    function ciz(){
      var it = d.items[idx];
      var ops = "";
      for (var i = 0; i < d.items.length; i++){
        ops += '<option value="' + i + '"' + (i === idx ? ' selected' : '') + '>' + d.items[i].ad + '</option>';
      }
      var satirHtml = "";
      for (var j = 0; j < it.satirlar.length; j++){
        var s = it.satirlar[j];
        var blurStyle = gizli ? "filter:blur(5px);cursor:pointer;user-select:none;transition:filter .2s" : "";
        satirHtml += '<div class="kr-ez-row" style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:9px 11px;margin-bottom:7px">'
          + '<div dir="rtl" style="font-size:19px;line-height:1.7;color:#1e2f27;margin-bottom:3px">' + s.arapca + '</div>'
          + '<div class="kr-ez-ok" style="font-size:13.5px;font-weight:700;color:#244c40;' + blurStyle + '" title="Görmek için dokunun">' + s.okunus + '</div>'
          + '<div style="font-size:12px;color:#58695f;margin-top:2px">' + s.anlam + '</div>'
          + '</div>';
      }
      el.innerHTML = '<div style="font-family:system-ui,-apple-system,sans-serif;background:#fbf9f4;border:1px solid #d8d0c0;border-top:4px solid #92743d;border-radius:12px;padding:15px 16px;color:#1e2f27;max-width:480px">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">'
        + '<span style="font-size:11px;font-weight:700;letter-spacing:.05em;color:#92743d">DOKUN & EZBERLE · 17 SURE VE DUA</span>'
        + '<button type="button" class="kr-ez-btn" style="font-size:12px;font-weight:700;background:' + (gizli ? '#92743d' : '#244c40') + ';color:#fff;border:none;border-radius:6px;padding:4px 9px;cursor:pointer">' + (gizli ? 'Okunuşları Göster' : 'Ezber Testi (Gizle)') + '</button>'
        + '</div>'
        + '<select aria-label="Sure veya dua seçin" class="kr-ez-sel" style="width:100%;font-size:14px;font-weight:700;color:#244c40;background:#fff;border:1px solid #cfc6b4;border-radius:8px;padding:7px 10px;margin-bottom:10px;cursor:pointer">' + ops + '</select>'
        + '<div style="max-height:280px;overflow-y:auto;padding-right:2px">' + satirHtml + '</div>'
        + '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;border-top:1px solid #e6dfd1;padding-top:8px;margin-top:6px">'
        + '<a href="https://kutsalrehber.com/namaz-sureleri-ezber-kartlari/?utm_source=sure_widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#244c40;font-weight:700;text-decoration:underline">Tam Namaz & Ezber Rehberi →</a>'
        + '<a href="https://kutsalrehber.com/?utm_source=sure_widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#68776e;text-decoration:none">Kutsal Rehber</a>'
        + '</div></div>';
      el.querySelector(".kr-ez-sel").addEventListener("change", function(e){ idx = parseInt(e.target.value, 10); ciz(); });
      el.querySelector(".kr-ez-btn").addEventListener("click", function(){ gizli = !gizli; ciz(); });
      var oklar = el.querySelectorAll(".kr-ez-ok");
      for (var k = 0; k < oklar.length; k++){
        oklar[k].addEventListener("click", function(){ this.style.filter = "none"; });
      }
    }
    ciz();
  }).catch(function(){});
})();
