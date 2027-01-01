# Affixsmith Plus+ verilerimi topluyor mu?

Hayır. Bizim bir sunucumuz yok, seninle ilgili hiçbir şey bize gelmez. Ama Plus+ pazar sitesindeki hesabınla çalışır, bunun nasıl olduğu da burada. [English](privacy.md)

## Girişini nasıl kullanır?

Resmi siteye kendi tarayıcında girersin. Oradaki küçük eklenti, uygulamada istediğin şeyi (bir arama ya da Travel to Hideout) açık bir pazar sayfasından gönderir, yanıtı uygulamaya verir. Şifre ve çerezler tarayıcıda kalır, eklenti onları okumaz.

- Yalnız `pathofexile2.com` üzerinde çalışır, başka bilgisayarla konuşmaz. Uygulama ile eklenti birbirini kendi bilgisayarında bulur (`127.0.0.1`) ve ortak bir gizli sayıyla tanır.
- Yalnız belirli istekleri geçirir: arama, ilanlar, History, Travel ya da mesaj. Başka bir şey geçmez.
- Pazar sayfası açıkken sitenin söylediği sınırlara ve live search'ün bir şey bulup bulmadığına bakar.
- Sitenin çerezlerini silebilir, ama yalnız sen düğmesine basıp onaylarsan.

## Bilgisayarında ne tutulur?

`%APPDATA%\affixsmith-plus` içinde: anahtarın ve ayarların, tarayıcıyı bağlayan gizli sayı, son saatlerde isteklerin ne zaman gönderildiği, craft verisi, fiyat listeleri ve item resimleri.

Tutulmayanlar: şifren, çerezler, ne aradığın, ilanlar, satıcı adları, sattıkların. Ayarlardaki log yalnız bellektedir, uygulama kapanınca gider.

## Silmek

Ayarlar > Log > "Bütün log ve verileri temizle" anahtarı, ayarları ve bütün verileri siler. Tarayıcı bağlıysa pazar sitesinden çıkarır, çerezlerini siler, eklentiyi kaldırır. Aynı düğme eklentinin küçük penceresinde de var. İki şey kalır: sitenin sınırı aşılmasın diye son aramaların saatleri (en çok altı saat) ve tarayıcının kendi kaydettiği şifreler.

## Anahtarlar

Bir anahtarın içinde senin için verilen ad, bir tarih ve bilgisayarının kodu vardır. Kod, Windows'un kendine verdiği bir numaradan hesaplanır; koddan numaraya dönülemez, uygulama onu hiçbir yere göndermez. Kodu sen iletirsin. Uygulama anahtarı bilgisayarında denetler.

Uygulama en yeni sürümün numarasıyla birlikte hangi anahtarların iptal edildiğini de okur. O listede yalnız sağlama kodları var, anahtar ve ad yok. Liste 30 gün okunamazsa uygulama, okunana kadar açılmaz. Anahtarlar GitHub'da durmaz, onları üreten gizli parça da durmaz. Yüklenen her değişiklik önce ikisi için de taranır.
