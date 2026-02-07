# Twitch Auto Collector (Drops + Kanal Puanı)

Bu proje, Twitch üzerinde aşağıdaki işlemleri otomatikleştirmeyi hedefleyen basit bir tarayıcı eklentisidir:

- **Kanal puanı bonusu** (Claim Bonus) butonu göründüğünde tıklamayı dener.
- Drops envanter bağlantısını düzenli olarak kontrol eder.

> Not: Bu tür otomasyonlar Twitch kullanım şartlarıyla çelişebilir. Kullanmadan önce platform kurallarını kontrol edin.

## Kurulum (Chrome / Edge)

1. Bu klasörü bilgisayarınıza indirin.
2. Tarayıcıda `chrome://extensions` (veya Edge için `edge://extensions`) sayfasını açın.
3. **Developer mode / Geliştirici modu** açın.
4. **Load unpacked / Paketlenmemiş öğe yükle** ile bu klasörü seçin.

## Kullanım

1. Twitch'te bir yayın sayfası açın.
2. Eklenti ikonuna tıklayıp **Otomatik toplama** seçeneğini açın.
3. Gerekirse Twitch sekmesini yenileyin.

## Dosyalar

- `manifest.json`: Eklenti yapılandırması.
- `content.js`: Twitch sayfasında otomatik kontrol çalıştırır.
- `popup.html` + `popup.js`: Eklenti aç/kapat arayüzü.
