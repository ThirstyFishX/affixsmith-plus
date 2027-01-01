<p align="center"><img src="assets/icon.png" alt="Affixsmith Plus+" width="112"></p>
<h1 align="center">Affixsmith Plus+</h1>
<p align="center"><b>Kendi pazar hesabınla Affixsmith.</b><br>Travel to Hideout, mesaj, satışların ve live search uygulamanın içinde.</p>
<p align="center"><a href="#plusın-ekledikleri">Ekledikleri</a> · <a href="#kurulum">Kurulum</a> · <a href="#girişin-ve-verilerin">Verilerin</a> · <a href="#risk">Risk</a> · <a href="README.md">English</a></p>

Plus+, davet edilen oyuncular için ayrı bir sürüm. Açmak için bilgisayarına özel bir anahtar gerekir. Ücretsizdir, satılmaz.
Girişsiz ve herkese açık olan normal uygulama mı lazım? O burada: [Affixsmith](https://github.com/ThirstyFishX/affixsmith/blob/main/README.tr.md).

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

1. [Son sürümden](https://github.com/ThirstyFishX/affixsmith-plus/releases/latest) `Affixsmith-Plus-Setup.exe` dosyasını indir, kur. Program bilgisayarının kodunu gösterir. Onu seni davet edene gönder, gelen anahtarı gir.
2. Sağ üstteki yuvarlak düğmeye bas, dört adımı izle. Bunlar Chrome, Edge ya da Brave'e küçük bir eklenti ekler.
3. O tarayıcıda pazar sitesine her zamanki gibi giriş yap.

<p align="center"><img src="docs/plus-connect.tr.png" alt="Tarayıcıyı adım adım bağlayan sayfa" width="400"></p>

Normal Affixsmith'i kullanıyorsan tuşların ve ayarların oradan alınır. Yeni sürümler kendiliğinden kurulur, eklenti de uygulamayla birlikte güncellenir.

**Kapatmak için:** tarayıcıda eklentiye tıkla, düğmeyi kapat. Yeniden açana kadar hiçbir şey yapmaz.

## Girişin ve verilerin

- Şifreni yalnız resmi siteye yazarsın. Plus+ onu görmez, çerezleri de okumaz.
- Bizim bir sunucumuz yok. Adın, aramaların, satışların ya da başka bir şeyin bize gelmez; bizden ya da bu sayfadan çalınacak bir verin de yok.
- Eklenti yalnız `pathofexile2.com` üzerinde çalışır, yalnız kendi bilgisayarındaki uygulamayla konuşur.
- Ayarlar > Log, bilgisayarında ne tutulduğunu ve uygulamanın ne yaptığını gösterir. Oradaki tek düğme, anahtarın ve girişin dahil hepsini siler.
- Anahtarlar ve adlar burada durmaz. İptal edilen bir anahtar, sahibi hakkında hiçbir şey söylemeyen bir sağlama koduyla yazılır.

### Kendin gör

Girişine dokunan tek parça eklenti, o yüzden [kaynak kodu burada](extension). `npm install` ve `npm run build` ile derleyip kurulu uygulamanın `browser-extension` klasörüyle karşılaştır: byte byte aynısı. Uygulamanın kendi kaynak kodu açık değil. Büyük bölümünün geldiği normal [Affixsmith](https://github.com/ThirstyFishX/affixsmith) ise açık.

Uygulamanın kendisi yalnız şu adreslere gidebilir:

| Adres | Ne için |
|---|---|
| `www.pathofexile.com` | Hesapsız aramalar |
| `web.poecdn.com` | GGG'nin currency fiyatları |
| `api.poe2scout.com` | Unique fiyatları |
| `repoe-fork.github.io` | Item resimleri |
| `raw.githubusercontent.com` | Craft verisi ve en yeni sürümün numarası |
| `github.com` | Uygulamanın yeni sürümü |
| `release-assets.githubusercontent.com` | Aynı dosya, GitHub'ın tuttuğu yerde |

Ayrıntısı [Gizlilik](docs/privacy.tr.md) sayfasında.

## Risk

Plus+, hesabını senin de kullandığın site üzerinden kullanır. GGG bunu onaylamadı; bir hesap için sonucu olmayacağına kimse söz veremez. Uygulama bunu başlamadan önce söyler, karar senindir.
Oyunun belleğini okumaz, dosyalarını değiştirmez, senin yerine oynamaz.

---

<sub>Eklenti [MIT lisanslı](extension/LICENSE). Başkalarının emekleri [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) içinde. Program olduğu gibi, hiçbir garanti olmadan verilir. This product isn't affiliated with or endorsed by Grinding Gear Games in any way.</sub>
