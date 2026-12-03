/*! Kutsal Rehber — Ücretsiz Sıradaki Dini Gün & Kandil Kartı Widget v2.0 | CC BY 4.0 | https://kutsalrehber.com */
(function(){
  var el = document.getElementById("kutsalrehber-dini-gun-widget");
  if (!el) return;
  var apiUrl = "https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/v1/takvim/dini-gunler-2026-2027.json";
  fetch(apiUrl).then(function(r){ return r.json(); }).then(function(d){
    var simdi = new Date();
    var bugun = new Date(simdi.getFullYear(), simdi.getMonth(), simdi.getDate());
    var eslesenler = [], kalan = 0;
    for (var i = 0; i < d.items.length; i++){
      var p = d.items[i].miladi_tarih.split("-");
      var t = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
      var f = Math.round((t.getTime() - bugun.getTime()) / 86400000);
      if (f >= 0){
        if (eslesenler.length === 0){
          eslesenler.push(d.items[i]);
          kalan = f;
        } else if (d.items[i].miladi_tarih === eslesenler[0].miladi_tarih){
          eslesenler.push(d.items[i]);
        } else {
          break;
        }
      }
    }
    if (!eslesenler.length) return;
    // Kandil veya bayram kaydını ana başlık olarak öne al
    eslesenler.sort(function(a, b){ return (a.tur === "kandil" || a.tur === "bayram") ? -1 : 1; });
    var secilen = eslesenler[0];
    var baslik = eslesenler.map(function(x){ return x.ad; }).join(" · ");
    var rozet = kalan === 0 ? "BUGÜN İDRAK EDİLİYOR" : (kalan + " GÜN KALDI");
    el.innerHTML = '<div style="font-family:system-ui,-apple-system,sans-serif;background:#fbf9f4;border:1px solid #d8d0c0;border-left:4px solid #244c40;border-radius:12px;padding:16px 18px;color:#1e2f27;max-width:480px">'
      + '<div style="font-size:11px;font-weight:700;letter-spacing:.06em;color:#92743d;margin-bottom:4px">SIRADAKİ MÜBAREK GÜN · ' + rozet + '</div>'
      + '<div style="font-size:17px;font-weight:700;color:#244c40;margin-bottom:4px">' + baslik + '</div>'
      + '<div style="font-size:14px;color:#3d4f45;margin-bottom:10px">' + secilen.miladi_tarih + ' (' + secilen.gun_adi + ') · ' + secilen.hicri_tarih + '<br><small>' + secilen.idrak_zamani + '</small></div>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:12.5px;border-top:1px solid #e6dfd1;padding-top:8px">'
      + '<div style="display:flex;gap:10px;flex-wrap:wrap">'
      + '<a href="' + secilen.rehber_url + '" target="_blank" rel="noopener" style="color:#244c40;font-weight:700;text-decoration:underline">Gecenin Rehberi →</a>'
      + '<a href="https://kutsalrehber.com/kandil-karti/?utm_source=dini_gun_widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#92743d;font-weight:700;text-decoration:underline">İsimli Kart Hazırla</a>'
      + '</div>'
      + '<a href="https://kutsalrehber.com/?utm_source=widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#68776e;text-decoration:none">Kutsal Rehber</a>'
      + '</div></div>';
  }).catch(function(){});
})();
