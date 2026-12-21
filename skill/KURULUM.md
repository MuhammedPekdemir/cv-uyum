# CV Uyum skill'ini kurma

Skill yalnızca **Claude**'da çalışır. ChatGPT ya da Gemini kullanıyorsan [CV Uyum sayfasını](https://muhammedpekdemir.github.io/cv-uyum/) aç.

## claude.ai ve Claude uygulaması

1. [cv-uyum-skill.zip](https://github.com/MuhammedPekdemir/cv-uyum/releases/latest/download/cv-uyum-skill.zip) dosyasını indir. **Zip'i açma.**
2. Claude'da kenar çubuğundan **Plugins** bölümünü aç, **Add → Upload plugin** seç ve zip'i yükle.
   Kenar çubuğunda **Customize** görüyorsan: **Customize → Skills → + → Create skill → Upload a skill**.
3. Kod çalıştırma ve dosya oluşturma özelliği ayarlarda açık olmalı; PDF'i bu özellik üretir.

Menü adları zamanla değişebilir. Güncel adımlar: [Claude yardım merkezi](https://support.claude.com/en/articles/12512180-use-skills-in-claude). Ücretsiz planda özel skill yüklenip yüklenemediğini de oradan kontrol et.

## Claude Code

`cv-uyum` klasörünü kullanıcı klasöründeki `.claude/skills/` içine kopyala. Python 3.9+ ve PDF için Chrome, Edge ya da Chromium gerekir.

## Kullanım

Yeni sohbette şunlardan birini yap:

- "CV hazırla" yaz ve kendini birkaç cümleyle anlat.
- Eski CV'ni (PDF, Word ya da metin) gönder.
- CV'ni ve iş ilanını birlikte gönder: "Bu ilana uydur."
- Birkaç ilanı birlikte gönder: "Hangisine daha uygunum?"

Sonunda PDF ile birlikte `cv-bilgilerim.json` verilir. **Bu dosyayı sakla.** Yeni ilanda onu ve ilanı göndermen yeter.

## Gizlilik

CV'n kullandığın Claude hesabına gider. Skill'in aracı internete bağlanmaz ve başka bir yere veri göndermez. `cv-bilgilerim.json` kişisel bilgilerini içerir; herkese açık bir yere koyma.
