# 🕌 Kutsal Rehber — Açık İslami Veri Setleri ve Statik JSON API (`v2027.3`)

[![Lisans: CC BY 4.0](https://img.shields.io/badge/Lisans-CC%20BY%204.0-244c40.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Ana Kütüphane](https://img.shields.io/badge/Web-kutsalrehber.com-92743d.svg)](https://kutsalrehber.com/)
[![Statik API](https://img.shields.io/badge/API-v1%20JSON%20%2F%20CSV%20%2F%20ICS-185a37.svg)](https://kutsalrehber.github.io/acik-veri/v1/index.json)

**[Kutsal Rehber (`kutsalrehber.com`)](https://kutsalrehber.com/)**; namaz, abdest, oruç, 81 il imsakiye, zekât, kurban, dualar, dini günler, hac ve umre konularında **%100 ücretsiz ve %100 reklamsız** hizmet veren Türkçe İslam Bilgi Kütüphanesidir.

Bu depo; T.C. Diyanet İşleri Başkanlığı, Din İşleri Yüksek Kurulu ve TDV İslâm Ansiklopedisi verileriyle doğrulanmış temel tablolarımızı **araştırmacılar, açık kaynak geliştiricileri, cami/dernek siteleri ve Büyük Dil Modelleri (LLM / RAG)** için makine tarafından okunabilir standartlarda (`JSON`, `CSV`, `Markdown`, `ICS`, `OpenAPI 3.1`) sunar.

---

## 📦 Veri Setleri Kataloğu

| Veri Seti | Kayıt Sayısı | Formatlar | İnteraktif Araç & Kanonik Kaynak |
| :--- | :--- | :--- | :--- |
| **1. 2026–2027 Diyanet Dini Günler ve Kandiller** | 16 dini gün/gece | [JSON](./v1/takvim/dini-gunler-2026-2027.json) · [CSV](./v1/takvim/dini-gunler-2026-2027.csv) · [MD](./v1/takvim/dini-gunler-2026-2027.md) · [ICS](./v1/takvim/dini-gunler.ics) | [2027 Dini Günler Takvimi](https://kutsalrehber.com/2027-dini-gunler/) · [Kandil Kartı](https://kutsalrehber.com/kandil-karti/) |
| **2. 2027 Ramazan İmsakiyesi (Türkiye 81 İl)** | **2.349 satır** (`81 il × 29 gün`) | [Özet JSON](./v1/imsakiye/2027/iller-ozet.json) · [81 İl JSON](./v1/imsakiye/2027/iller/) · [Tam CSV](./v1/imsakiye/2027/imsakiye-2027-81-il-tam.csv) | [81 İl İmsakiye + Görsel Kart İndir](https://kutsalrehber.com/imsakiye/) |
| **3. Orucu Bozan ve Bozmayan 38 Tıbbi/Günlük Durum** | 38 fıkhî karar | [JSON](./v1/fikih/orucu-bozan-bozmayan-38-durum.json) · [CSV](./v1/fikih/orucu-bozan-bozmayan-38-durum.csv) · [MD](./v1/fikih/orucu-bozan-bozmayan-38-durum.md) | [Orucu Bozar mı? Anlık Karar Motoru](https://kutsalrehber.com/orucu-bozan-durumlar/#karar-motoru) |
| **4. Altın Zekâtı Nisap (80,18 gr) & Ayar Milyem** | 4 ayar + 4 sarrafiye | [JSON](./v1/fikih/altin-zekati-ayar-milyem.json) | [24/22/18/14 Ayar & Euro/TL Hesaplayıcı](https://kutsalrehber.com/altin-zekati/#ayar-hesaplayici) |
| **5. Hanefî ve Şâfiî İbadet Farkları Matrisi** | 14 temel konu | [JSON](./v1/fikih/hanefi-safii-ibadet-farklari.json) · [MD](./v1/fikih/hanefi-safii-ibadet-farklari.md) | [İslam Bilgi Kütüphanesi](https://kutsalrehber.com/rehberler/) |
| **6. Esmaül Hüsna (Allah'ın 99 Güzel İsmi)** | 99 isim | [JSON](./v1/dualar/esmaul-husna-99-isim.json) · [CSV](./v1/dualar/esmaul-husna-99-isim.csv) | [Esmaül Hüsna Tam Rehberi](https://kutsalrehber.com/esmaul-husna/) |
| **7. Beş Vakit, Cuma, Teravih & Bayram Namazı Rekâtları** | 8 namaz tablosu (40 rekât) | [JSON](./v1/namaz/bes-vakit-namaz-rekat-tablosu.json) · [CSV](./v1/namaz/bes-vakit-namaz-rekat-tablosu.csv) · [MD](./v1/namaz/bes-vakit-namaz-rekat-tablosu.md) | [Namaz Kaç Rekât?](https://kutsalrehber.com/namaz-kac-rekat/) · [Namaz Rehberi](https://kutsalrehber.com/namaz-rehberi/) |
| **8. Hac ve Umre Rükünleri, Mîkat & Şeytan Taşlama** | 6 mîkat + 4 adım + 4 cemre | [JSON](./v1/hac-umre/umre-ve-hac-rehberi-veri-seti.json) · [MD](./v1/hac-umre/umre-ve-hac-rehberi-veri-seti.md) | [Umre Sayacı](https://kutsalrehber.com/tavaf-say-sayaci/) · [Hac Modu](https://kutsalrehber.com/hac-modu/) |
| **9. Kutsal Rehber Tam Kütüphane Kataloğu (Tüm Site)** | **168 sayfa & rehber** | [JSON](./v1/kutuphane/kutsalrehber-tam-katalog.json) · [CSV](./v1/kutuphane/kutsalrehber-tam-katalog.csv) · [MD](./v1/kutuphane/kutsalrehber-tam-katalog.md) | [Tüm Rehberler Dizini](https://kutsalrehber.com/rehberler/) |

---

## 🗓️ 2026–2027 Özet Dini Günler Tablosu (Diyanet)

| Dini Gün | Miladi Tarih | Hicri Tarih | İdrak Zamanı | Rehber |
| :--- | :--- | :--- | :--- | :--- |
| **Regaib Kandili & Üç Aylar** | 10 Aralık 2026 Perşembe | 1 Receb 1448 | Perşembe akşamı | [Oku](https://kutsalrehber.com/regaib-kandili/) |
| **Miraç Kandili** | 4 Ocak 2027 Pazartesi | 26 Receb 1448 | Pazartesi akşamı | [Oku](https://kutsalrehber.com/mirac-kandili/) |
| **Berat Kandili** | 22 Ocak 2027 Cuma | 14 Şaban 1448 | Cuma akşamı | [Oku](https://kutsalrehber.com/berat-kandili/) |
| **Ramazan Başlangıcı** | 8 Şubat 2027 Pazartesi | 1 Ramazan 1448 | İlk sahur 7 Şubat'ı 8 Şubat'a bağlayan gece | [Oku](https://kutsalrehber.com/ramazan-rehberi/) |
| **Kadir Gecesi** | 5 Mart 2027 Cuma | 26 Ramazan 1448 | Cuma akşamı | [Oku](https://kutsalrehber.com/kadir-gecesi/) |
| **Ramazan Bayramı** | 9–11 Mart 2027 (Salı–Perşembe) | 1–3 Şevval 1448 | Bayram namazı 9 Mart sabahı | [Oku](https://kutsalrehber.com/ramazan-bayrami/) |
| **Kurban Bayramı Arifesi (Arafat)** | 15 Mayıs 2027 Cumartesi | 9 Zilhicce 1448 | Gün boyu | [Oku](https://kutsalrehber.com/arafat-gunu-nedir-vakfe-ibadeti-fazileti-ve-oruc-tam-rehber/) |
| **Kurban Bayramı** | 16–19 Mayıs 2027 (Pazar–Çarşamba) | 10–13 Zilhicce 1448 | Bayram namazı 16 Mayıs sabahı | [Oku](https://kutsalrehber.com/kurban-nedir-kurban-kesimi-sartlari-ve-kurban-bayrami-rehberi/) |
| **Hicri Yılbaşı (1449)** | 6 Haziran 2027 Pazar | 1 Muharrem 1449 | Gün boyu | [Oku](https://kutsalrehber.com/2027-dini-gunler/) |
| **Aşure Günü** | 15 Haziran 2027 Salı | 10 Muharrem 1449 | Gün boyu | [Oku](https://kutsalrehber.com/2027-dini-gunler/) |
| **Mevlid Kandili** | 13 Ağustos 2027 Cuma | 11 Rebiülevvel 1449 | Cuma akşamı | [Oku](https://kutsalrehber.com/2027-dini-gunler/) |

---

## ⚡ Ücretsiz Statik JSON API & Widget Kullanımı

Sunucu anahtarı (API Key) gerektirmez; hem **GitHub Pages** hem **jsDelivr Global Edge CDN** üzerinden CORS açık olarak çağrılabilir:

```javascript
// İstanbul 2027 Ramazan İmsakiyesi (29 gün + ilçe farkları)
const res = await fetch("https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/v1/imsakiye/2027/iller/istanbul.json");
const data = await res.json();
console.log(data.ozet);
```

### Cami, Dernek ve Blog Siteleri İçin Tek Satırlık Ücretsiz Widget
```html
<div id="kutsalrehber-dini-gun-widget"></div>
<script src="https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/widgets/siradaki-dini-gun-widget.js" defer></script>

<!-- 81 İl 2027 Ramazan İmsakiyesi Kartı (data-il="ankara", "izmir", "bursa" vb. değiştirilebilir) -->
<div id="kutsalrehber-imsakiye-widget" data-il="istanbul"></div>
<script src="https://cdn.jsdelivr.net/gh/kutsalrehber/acik-veri@main/widgets/imsakiye-2027-il-widget.js" defer></script>
```

### ChatGPT (Custom GPT) ve Yapay Zekâ Ajanları (OpenAPI 3.1 & `llms.txt`)
- **OpenAPI 3.1 Şeması:** [`openapi.json`](./openapi.json) dosyasını doğrudan ChatGPT *Actions* veya ajan araçlarınıza bağlayabilirsiniz.
- **LLM Dizin Haritası:** [`https://kutsalrehber.com/llms.txt`](https://kutsalrehber.com/llms.txt)

---

## 📜 Lisans ve Atıf Şartı (`CC BY 4.0`)

Bu veri setleri **Creative Commons Attribution 4.0 International (`CC BY 4.0`)** lisansıyla sunulmaktadır. Verileri kullandığınız web sitesinde, mobil uygulamada, araştırmada veya yapay zekâ yanıtında **[Kutsal Rehber (`https://kutsalrehber.com`)](https://kutsalrehber.com/)** kaynağını aktif bağlantı ile belirtmeniz yeterlidir.

---

*English Summary: 9 verified Turkish Islamic open datasets (2026–2027 Diyanet Hijri/Gregorian religious calendar, 2027 81-province Ramadan timetable with 2,349 daily rows, 38 medical/daily fasting fiqh rulings, 24K/22K/18K/14K gold zakat constants, Hanafi/Shafi'i comparison matrix, 99 Names of Allah, 5 daily prayers rak'ah table, Hajj/Umrah miqat & jamarat dataset, and complete 168-page library catalog) + 2 embeddable JS widgets curated by [Kutsal Rehber](https://kutsalrehber.com/). Licensed under CC BY 4.0.*
