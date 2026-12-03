/*! Kutsal Rehber — Ücretsiz 81 İl Seçilebilir 2027 Ramazan İmsakiyesi Widget v2.0 | CC BY 4.0 | https://kutsalrehber.com */
(function(){
  var el = document.getElementById("kutsalrehber-imsakiye-widget");
  if (!el) return;
  var ILLER = [["adana","Adana"],["adiyaman","Adıyaman"],["afyonkarahisar","Afyonkarahisar"],["agri","Ağrı"],["aksaray","Aksaray"],["amasya","Amasya"],["ankara","Ankara"],["antalya","Antalya"],["ardahan","Ardahan"],["artvin","Artvin"],["aydin","Aydın"],["balikesir","Balıkesir"],["bartin","Bartın"],["batman","Batman"],["bayburt","Bayburt"],["bilecik","Bilecik"],["bingol","Bingöl"],["bitlis","Bitlis"],["bolu","Bolu"],["burdur","Burdur"],["bursa","Bursa"],["canakkale","Çanakkale"],["cankiri","Çankırı"],["corum","Çorum"],["denizli","Denizli"],["diyarbakir","Diyarbakır"],["duzce","Düzce"],["edirne","Edirne"],["elazig","Elazığ"],["erzincan","Erzincan"],["erzurum","Erzurum"],["eskisehir","Eskişehir"],["gaziantep","Gaziantep"],["giresun","Giresun"],["gumushane","Gümüşhane"],["hakkari","Hakkari"],["hatay","Hatay"],["igdir","Iğdır"],["isparta","Isparta"],["istanbul","İstanbul"],["izmir","İzmir"],["kahramanmaras","Kahramanmaraş"],["karabuk","Karabük"],["karaman","Karaman"],["kars","Kars"],["kastamonu","Kastamonu"],["kayseri","Kayseri"],["kilis","Kilis"],["kirikkale","Kırıkkale"],["kirklareli","Kırklareli"],["kirsehir","Kırşehir"],["kocaeli","Kocaeli"],["konya","Konya"],["kutahya","Kütahya"],["malatya","Malatya"],["manisa","Manisa"],["mardin","Mardin"],["mersin","Mersin"],["mugla","Muğla"],["mus","Muş"],["nevsehir","Nevşehir"],["nigde","Niğde"],["ordu","Ordu"],["osmaniye","Osmaniye"],["rize","Rize"],["sakarya","Sakarya"],["samsun","Samsun"],["sanliurfa","Şanlıurfa"],["siirt","Siirt"],["sinop","Sinop"],["sirnak","Şırnak"],["sivas","Sivas"],["tekirdag","Tekirdağ"],["tokat","Tokat"],["trabzon","Trabzon"],["tunceli","Tunceli"],["usak","Uşak"],["van","Van"],["yalova","Yalova"],["yozgat","Yozgat"],["zonguldak","Zonguldak"]];
  var seciliIl = (el.getAttribute("data-il") || "istanbul").toLowerCase().replace(/[^a-z0-9-]/g, "");
  var seciciGoster = el.getAttribute("data-secici") !== "kapali";

  function yerelTarih(){
    var n = new Date();
    var m = String(n.getMonth() + 1).padStart(2, "0");
    var day = String(n.getDate()).padStart(2, "0");
    return n.getFullYear() + "-" + m + "-" + day;
  }

  function yukle(ilSlug){
    var apiUrl = "https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/v1/imsakiye/2027/iller/" + ilSlug + ".json";
    fetch(apiUrl).then(function(r){ return r.json(); }).then(function(d){
      var bugun = yerelTarih();
      var sec = d.gunler[0];
      for (var i = 0; i < d.gunler.length; i++){
        if (d.gunler[i].miladi_tarih >= bugun){ sec = d.gunler[i]; break; }
      }
      var ops = "";
      if (seciciGoster){
        ops = '<select aria-label="İl seçin" style="font-size:13px;font-weight:600;color:#244c40;background:#fff;border:1px solid #cfc6b4;border-radius:7px;padding:4px 8px;cursor:pointer">';
        for (var j = 0; j < ILLER.length; j++){
          ops += '<option value="' + ILLER[j][0] + '"' + (ILLER[j][0] === ilSlug ? " selected" : "") + '>' + ILLER[j][1] + '</option>';
        }
        ops += '</select>';
      }
      el.innerHTML = '<div style="font-family:system-ui,-apple-system,sans-serif;background:#fbf9f4;border:1px solid #d8d0c0;border-top:4px solid #244c40;border-radius:12px;padding:16px 18px;color:#1e2f27;max-width:480px">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">'
        + '<span style="font-size:11px;font-weight:700;letter-spacing:.06em;color:#92743d">2027 RAMAZAN İMSAKİYESİ · DİYANET</span>'
        + ops + '</div>'
        + '<div style="font-size:17px;font-weight:700;color:#244c40;margin-bottom:6px">' + d.il + ' — ' + sec.ramazan_gunu + '. Gün (' + sec.etiket + ')</div>'
        + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0;text-align:center">'
        + '<div style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:8px"><div style="font-size:11px;color:#58695f">İmsak (Sahur)</div><div style="font-size:16px;font-weight:700;color:#244c40">' + sec.imsak + '</div></div>'
        + '<div style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:8px"><div style="font-size:11px;color:#58695f">İftar (Akşam)</div><div style="font-size:16px;font-weight:700;color:#92743d">' + sec.aksam_iftar + '</div></div>'
        + '<div style="background:#fff;border:1px solid #e6dfd1;border-radius:8px;padding:8px"><div style="font-size:11px;color:#58695f">Teravih (Yatsı)</div><div style="font-size:16px;font-weight:700;color:#244c40">' + sec.yatsi_teravih + '</div></div>'
        + '</div>'
        + '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:12.5px;border-top:1px solid #e6dfd1;padding-top:8px">'
        + '<a href="' + d.canonical_url + '" target="_blank" rel="noopener" style="color:#244c40;font-weight:700;text-decoration:underline">' + d.il + ' 29 Günlük Tablo & Görsel Kart →</a>'
        + '<a href="https://kutsalrehber.com/imsakiye/?utm_source=imsakiye_widget&utm_medium=embed" target="_blank" rel="noopener" style="color:#68776e;text-decoration:none">Kutsal Rehber</a>'
        + '</div></div>';
      var sel = el.querySelector("select");
      if (sel){
        sel.addEventListener("change", function(e){ yukle(e.target.value); });
      }
    }).catch(function(){});
  }
  yukle(seciliIl);
})();
