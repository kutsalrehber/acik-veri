/*! Kutsal Rehber — Ücretsiz 81 İl 2027 Ramazan İmsakiyesi Widget v1.0 | CC BY 4.0 | https://kutsalrehber.com */
(function(){
  var el = document.getElementById("kutsalrehber-imsakiye-widget");
  if (!el) return;
  var il = (el.getAttribute("data-il") || "istanbul").toLowerCase().replace(/[^a-z0-9-]/g, "");
  var apiUrl = "https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/v1/imsakiye/2027/iller/" + il + ".json";
  fetch(apiUrl).then(function(r){ return r.json(); }).then(function(d){
    var bugun = new Date().toISOString().slice(0, 10);
    var sec = d.gunler[0];
    for (var i = 0; i < d.gunler.length; i++){
      if (d.gunler[i].miladi_tarih >= bugun){ sec = d.gunler[i]; break; }
    }
    el.innerHTML = '<div style="font-family:system-ui,-apple-system,sans-serif;background:#fbf9f4;border:1px solid #d8d0c0;border-top:4px solid #244c40;border-radius:12px;padding:16px 18px;color:#1e2f27;max-width:460px">'
      + '<div style="font-size:11px;font-weight:700;letter-spacing:.06em;color:#92743d;margin-bottom:4px">2027 RAMAZAN İMSAKİYESİ · DİYANET VAKİTLERİ</div>'
      + '<div style="font-size:18px;font-weight:700;color:#244c40;margin-bottom:6px">' + d.il + ' — ' + sec.ramazan_gunu + '. Gün (' + sec.etiket + ')</div>'
      + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0;text-align:center">'
      + '<div style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:8px"><div style="font-size:11px;color:#58695f">İmsak (Sahur)</div><div style="font-size:16px;font-weight:700;color:#244c40">' + sec.imsak + '</div></div>'
      + '<div style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:8px"><div style="font-size:11px;color:#58695f">İftar (Akşam)</div><div style="font-size:16px;font-weight:700;color:#92743d">' + sec.aksam_iftar + '</div></div>'
      + '<div style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:8px"><div style="font-size:11px;color:#58695f">Teravih (Yatsı)</div><div style="font-size:16px;font-weight:700;color:#244c40">' + sec.yatsi_teravih + '</div></div>'
      + '</div>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:12.5px;border-top:1px solid #e6dfd1;padding-top:8px">'
      + '<a href="' + d.canonical_url + '" target="_blank" rel="noopener" style="color:#244c40;font-weight:700;text-decoration:underline">' + d.il + ' 29 Günlük Tam Tablo & Kart İndir →</a>'
      + '<a href="https://kutsalrehber.com/imsakiye/?utm_source=imsakiye_widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#68776e;text-decoration:none">Kutsal Rehber</a>'
      + '</div></div>';
  }).catch(function(){});
})();
