# Affixsmith Plus+ verilerimi topluyor mu?

Hayır. Bizim bir sunucumuz yok, seninle ilgili hiçbir şey bize gelmez. Ama Plus+ pazar sitesindeki hesabınla çalışır, bunun nasıl olduğu da burada. [English](privacy.md)

## Girişini nasıl kullanır?

Resmi siteye kendi tarayıcında girersin. Oradaki küçük eklenti, uygulamada istediğin şeyi (bir arama ya da Travel to Hideout) açık bir pazar sayfasından gönderir, yanıtı uygulamaya verir. Şifre ve çerezler tarayıcıda kalır, eklenti onları okumaz.

- Yalnız `pathofexile2.com` üzerinde çalışır, başka bilgisayarla konuşmaz. Uygulama ile eklenti birbirini kendi bilgisayarında bulur (`127.0.0.1`) ve ortak bir gizli sayıyla tanır.
- Yalnız belirli istekleri geçirir: arama, ilanlar, History, Travel ya da mesaj. Başka bir şey geçmez.
- Pazar sayfası açıkken sitenin söylediği sınırlara ve live search'ün bir şey bulup bulmadığına bakar. Sitenin sınırı doluyken live search'ün yeni ilanları, sayfa yüklemeden önce orada sıra bekler. Eklenti bunun için ek istek göndermez.
- Sitenin çerezlerini silebilir, ama yalnız sen düğmesine basıp onaylarsan.

## Bilgisayarında ne tutulur?

`%APPDATA%\affixsmith-plus` içinde: ayarların, risk metnini kabul ettiğin, son duyurunun söylediği, tarayıcıyı bağlayan gizli sayı, son saatlerde isteklerin ne zaman gönderildiği, craft verisi, fiyat listeleri ve item resimleri.

Tutulmayanlar: şifren, çerezler, ne aradığın, ilanlar, satıcı adları, sattıkların. Ayarlardaki log yalnız bellektedir, uygulama kapanınca gider.

## Silmek

Ayarlar > Log > "Bütün log ve verileri temizle" ayarları ve bütün verileri siler. Tarayıcı bağlıysa pazar sitesinden çıkarır, çerezlerini siler, eklentiyi kaldırır. Aynı düğme eklentinin küçük penceresinde de var. İki şey kalır: sitenin sınırı aşılmasın diye son aramaların saatleri (en çok altı saat) ve tarayıcının kendi kaydettiği şifreler.

## Normal uygulamaya dönmek

Ayarlar > Genel > "Normal Affixsmith'e dön" aynı şeyleri siler, tek farkla: tuşların `config.json` içinde kalır, geri gelirsen yeniden ayarlamazsın.

## Uygulamanın okuduğu duyuru

Uygulama on beş dakikada bir GitHub'dan küçük bir dosya okur: en yeni sürüm ve hesabını kullanan bölümlerden hangilerinin herkeste kapatıldığı. İmzalıdır, başkası yazamaz. Bölüm kapatabilir, başka bir şey yapamaz. Bu istek, her indirme gibi GitHub'a IP adresini gösterir, bize bir şey söylemez. Duyuru üç gün okunamazsa o bölümler okunana kadar durur.

Anahtar da kayıt da yok. 0.37.7'ye kadarki sürümler, içinde ad olan bir anahtar istiyordu; yeni sürüm açılırken onu bilgisayarından siler.
