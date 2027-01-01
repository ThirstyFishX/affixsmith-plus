<p align="center"><img src="assets/icon.png" alt="Affixsmith Plus+" width="112"></p>
<h1 align="center">Affixsmith Plus+</h1>
<p align="center"><b>Kendi pazar hesabınla Affixsmith.</b><br>Travel to Hideout, mesaj, satışların ve live search uygulamanın içinde.</p>
<p align="center"><a href="#plusın-ekledikleri">Ekledikleri</a> · <a href="#kurulum">Kurulum</a> · <a href="#girişin-ve-verilerin">Verilerin</a> · <a href="#risk">Risk</a> · <a href="README.md">English</a></p>

Plus+ ayrı bir sürüm. Giriş isteyen çok olduğu için hazırladık. Ücretsizdir, herkese açıktır, satılmaz.
**GGG onu onaylamadı, hesabını riske atabilir. Kullanırsan sorumluluk sende; hesabına olacaklardan biz sorumlu değiliz.** Önce [riski oku](#risk).
Girişsiz olan normal uygulama mı lazım? O burada: [Affixsmith](https://github.com/ThirstyFishX/affixsmith/blob/main/README.tr.md).

## Plus+'ın ekledikleri

| | Affixsmith | Plus+ |
|---|---|---|
| Fiyat bakma, craft yardımı, stash fiyatları, loot filter, campaign rehberi | ✓ | ✓ |
| Pazar sitesinin altı saatte izin verdiği arama | 300 | girişinle 600 |
| Travel to Hideout ve satıcıya mesaj | sitede | uygulamada |
| Satışlarının geçmişi (History) | sitede | uygulamada |
| Live search bir şey bulunca | sitede | oyunun üstünde uyarı, altında Travel to Hideout |
| Giriş | yok | kendi tarayıcın |

<p align="center"><img src="docs/plus-history.tr.png" alt="Satışlarının listesi, biri açılmış" width="400"></p>

Bir basış tek iş yapar. Plus+ kendi kendine gitmez, yazmaz, satın almaz.
İki sürümün ortak özellikleri [özellik listesinde](https://github.com/ThirstyFishX/affixsmith/blob/main/docs/features.tr.md).

## Kurulum

1. [Son sürümden](https://github.com/ThirstyFishX/affixsmith-plus/releases/latest) `Affixsmith-Plus-Setup.exe` dosyasını indir, kur. Ya da normal Affixsmith'in ilk sayfasında **Plus+'a geç** düğmesine bas, bunu senin için o yapsın. Risk metnini oku, kabul ediyorsan üç kutuyu işaretle.
2. Sağ üstteki yuvarlak düğmeye bas, dört adımı izle. Bunlar Chrome, Edge ya da Brave'e küçük bir eklenti ekler.
3. O tarayıcıda pazar sitesine her zamanki gibi giriş yap.

<p align="center"><img src="docs/plus-connect.tr.png" alt="Tarayıcıyı adım adım bağlayan sayfa" width="400"></p>

Normal Affixsmith'i kullanıyorsan tuşların ve ayarların oradan alınır. Yeni sürümler kendiliğinden kurulur, eklenti de uygulamayla birlikte güncellenir.

**Kapatmak için:** tarayıcıda eklentiye tıkla, düğmeyi kapat. Yeniden açana kadar hiçbir şey yapmaz.

**Geri dönmek için:** Ayarlar > Genel > **Normal Affixsmith'e dön**, tuşların dışında Plus+'ın her şeyini siler, bağlı tarayıcında pazar sitesinden çıkarır, eklentiyi kaldırır ve normal uygulamayı açar. Plus+ kurulu kalır, onu Windows ayarlarından kaldırırsın.

## Girişin ve verilerin

- Şifreni yalnız resmi siteye yazarsın. Plus+ onu görmez, çerezleri de okumaz.
- Bizim bir sunucumuz yok. Adın, aramaların, satışların ya da başka bir şeyin bize gelmez; bizden ya da bu sayfadan çalınacak bir verin de yok.
- Eklenti yalnız `pathofexile2.com` üzerinde çalışır, yalnız kendi bilgisayarındaki uygulamayla konuşur.
- Ayarlar > Log, bilgisayarında ne tutulduğunu ve uygulamanın ne yaptığını gösterir. Oradaki tek düğme, girişin dahil hepsini siler.

### Kendin gör

Girişine dokunan tek parça eklenti, o yüzden [kaynak kodu burada](extension). `npm install` ve `npm run build` ile derleyip kurulu uygulamanın `browser-extension` klasörüyle karşılaştır: byte byte aynısı. Uygulamanın kendi kaynak kodu açık değil. Büyük bölümünün geldiği normal [Affixsmith](https://github.com/ThirstyFishX/affixsmith) ise açık.

Uygulamanın kendisi yalnız şu adreslere gidebilir:

| Adres | Ne için |
|---|---|
| `www.pathofexile.com` | Hesapsız aramalar |
| `web.poecdn.com` | GGG'nin currency fiyatları |
| `api.poe2scout.com` | Unique fiyatları |
| `repoe-fork.github.io` | Item resimleri |
| `raw.githubusercontent.com` | Craft verisi ve küçük, imzalı bir duyuru: en yeni sürüm ve kapatılan bölümler |
| `github.com` | Uygulamanın yeni sürümü |
| `release-assets.githubusercontent.com` | Aynı dosya, GitHub'ın tuttuğu yerde |

Ayrıntısı [Gizlilik](docs/privacy.tr.md) sayfasında.

## Risk

Plus+, hesabını senin de kullandığın site üzerinden kullanır. GGG bunu onaylamadı. Koşulları, izni olmadan başka programların hesabına erişmesine izin vermiyor; bu yüzden bir hesabı kısıtlayabilir ya da kapatabilir. Riskin düşük olduğunu düşünüyoruz ama sıfır değil. Plus+'ı ne kadar çok kişi kullanırsa o kadar göze batar.

**Hesabına olacaklardan sen sorumlusun.** Plus+'ı kullanmaya sen karar verirsin, programı olduğu gibi alırsın, yapanlar sonucundan sorumlu değildir. Uygulama başlamadan önce bunu onaylamanı ister. Onaylamıyorsan normal [Affixsmith](https://github.com/ThirstyFishX/affixsmith/blob/main/README.tr.md) hesabın olmadan çalışır.

**Düğmelere makro ya da başka bir program bastırma.** GGG otomasyonu yasaklıyor, hesabına mal olabilir. Uygulama bunu bilerek zorlaştırır: bir basış tek iş yapar, live search'e yeni düşen ilana ilk anda basılamaz, düğmesi her seferinde başka yerdedir, bir dakikada beş Travel ya da mesajdan sonra beş dakika ara verilir.

**Bölümleri kapatabiliriz.** Travel, live search, History ya da hesabınla arama tehlikeli çıkarsa o bölümü yeni sürüm beklemeden herkeste durdurabiliriz. Her kopya bunun için on beş dakikada bir küçük, imzalı bir duyuru okur. Duyuru yalnız bölüm kapatabilir, uygulamaya bir şey yaptıramaz, seninle ilgili bir şey de söylemez. Uygulama onu üç gün okuyamazsa hesabını kullanan bölümler okunana kadar durur.

Oyunun belleğini okumaz, dosyalarını değiştirmez, senin yerine oynamaz.

---

<sub>Eklenti [MIT lisanslı](extension/LICENSE). Başkalarının emekleri [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) içinde. Program olduğu gibi, hiçbir garanti olmadan verilir. This product isn't affiliated with or endorsed by Grinding Gear Games in any way.</sub>
