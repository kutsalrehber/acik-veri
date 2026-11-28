/*! Kutsal Rehber — Ücretsiz Sıradaki Dini Gün & Kandil Kartı Widget v1.0 | CC BY 4.0 | https://kutsalrehber.com */
(function(){
  var el = document.getElementById("kutsalrehber-dini-gun-widget");
  if (!el) return;
  var apiUrl = "https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/v1/takvim/dini-gunler-2026-2027.json";
  fetch(apiUrl).then(function(r){ return r.json(); }).then(function(d){
    var bugun = new Date(); bugun.setHours(0,0,0,0);
    var secilen = null, kalan = 0;
    for (var i = 0; i < d.items.length; i++){
      var t = new Date(d.items[i].miladi_tarih + "T00:00:00");
      var f = Math.round((t.getTime() - bugun.getTime()) / 86400000);
      if (f >= 0){ secilen = d.items[i]; kalan = f; break; }
    }
    if (!secilen) return;
    var rozet = kalan === 0 ? "BUGÜN İDRAK EDİLİYOR" : (kalan + " GÜN KALDI");
    el.innerHTML = '<div style="font-family:system-ui,-apple-system,sans-serif;background:#fbf9f4;border:1px solid #d8d0c0;border-left:4px solid #244c40;border-radius:10px;padding:16px 18px;color:#1e2f27;max-width:460px">'
      + '<div style="font-size:11px;font-weight:700;letter-spacing:.06em;color:#92743d;margin-bottom:4px">SIRADAKİ MÜBAREK GÜN · ' + rozet + '</div>'
      + '<div style="font-size:17px;font-weight:700;color:#244c40;margin-bottom:4px">' + secilen.ad + '</div>'
      + '<div style="font-size:14px;color:#3d4f45;margin-bottom:10px">' + secilen.miladi_tarih + ' (' + secilen.gun_adi + ') · ' + secilen.hicri_tarih + '<br><small>' + secilen.idrak_zamani + '</small></div>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px;border-top:1px solid #e6dfd1;padding-top:8px">'
      + '<a href="' + secilen.rehber_url + '" target="_blank" rel="noopener" style="color:#244c40;font-weight:700;text-decoration:underline">Gecenin Rehberi →</a>'
      + '<a href="https://kutsalrehber.com/?utm_source=widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#68776e;text-decoration:none">Kaynak: Kutsal Rehber</a>'
      + '</div></div>';
  }).catch(function(){});
})();
