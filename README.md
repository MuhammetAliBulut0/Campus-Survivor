# Campus Survivor 🧟📚

Tarayıcıda oynanan, 3D, chibi tarzı bir kampüs zombi hayatta kalma oyunu. Final gecesi bozulan fotokopi makinesi sınav kâğıtlarını canlandırır, kâğıtlara dokunan herkes zombiye döner. Kardeşin Efe ve köpeğin Karabaş evde yalnız: kampüsten evine kadar kitap fırlatarak yolunu aç!

**Oyna:** `index.html` dosyasını tarayıcıda açman yeterli (internet bağlantısı gerekir: Three.js ve yazı tipleri CDN'den yüklenir).

## Özellikler
- 5 bölüm ve harita: Kampüs → Metrobüs Durağı → Çarşı → Evin Sokağı → Ev
- Her bölgeye özel boss: Bekçi Baba, Şoför Zombi, Pazarcı Dev, Nazmiye Teyze, Fotokopi Makinesi
- Farklı davranan zombiler: dilenci (jeton çalar), simitçi, terlik atan teyze, üç tekerli bisikletli çocuk…
- 18 kostüm (5 boss kostümü dahil), her birine özel 3 ulti, renk paletleri ve karakter tasarımı
- Kış Festivali etkinlik bölümü, Günün Meydan Okuması, Efe'yi Koru, Elektrik Kesintisi ve Bilgi Yarışması modları
- Yardımcı köpek Karabaş, 12 rozet ve günlük giriş ödülü
- Defter temalı hikâye sahneleri ve "Eve giden yol" haritası
- Görevler, Ekstra zor modu, Zaman Yarışı ve Boss Koşusu
- Türkçe, İngilizce ve Fransızca
- Kodla üretilen müzik (gündüz, gece, boss, menü)

## Klasörler
| Klasör | İçerik |
|---|---|
| `index.html` | Derlenmiş, tek dosyalık oyun |
| `src/` | Kaynak parçalar (`build.py` bunları birleştirir) |
| `tests/` | Playwright ile otomatik testler ve oyuncu botları |
| `docs/` | Test raporları ve ham sonuçlar |
| `legacy/` | Oyunun eski sürümleri |

## Derleme
```bash
python3 build.py   # src/ içindekileri index.html'e birleştirir
```

## Testler
Testler Python Playwright ve Three.js r128 ister:
```bash
pip install playwright && playwright install chromium
npm pack three@0.128.0 && tar xzf three-0.128.0.tgz && cp package/build/three.js tests/three.min.js
cd tests && python3 playtest_bots.py
```
`index.html#debug` adresiyle açınca `window.KZG` hata ayıklama araçları kullanılabilir. Oyun içi Ayarlar'da bir Yönetici paneli de var.

Claude ile birlikte geliştirildi.

## Grafik yenileme (FAZ 1)

Ana karakter, öğrenci zombisi, Karabaş ve Kampüs haritası yeniden yapıldı. Yeni toon shader, post-processing ve Düşük/Orta/Yüksek/Ultra kalite ayarı eklendi. Ayrıntılar, ölçümler ve önce/sonra görselleri: [docs/GRAFIK_FAZ1.md](docs/GRAFIK_FAZ1.md).

Yeni kaynak dosyaları: `src/sdf.js` (organik modelleme), `src/gfx.js` (render ve kalite), `src/kampus.js`, `src/hero.js`, `src/zombie-v2.js`, `src/dog.js`.
Grafik yenilemesinden önceki sürüm `yedek-grafik-oncesi` dalında duruyor.

## Hikâye: Silgi Serumu

Salgın, kütüphanedeki fotokopi makinesinin patlayan tonerinden çıkıyor: mürekkep kime bulaştıysa zombi oluyor. Yemekhane Ablası açılışta kütüphanecinin masasındaki Silgi Serumu kutusunu (6 doz) verir. Her boss yenilince serum sıkılır; Bekçi Baba, Şoför Cemil Abi, Pazarcı Hüseyin Abi ve Nazmiye Teyze insan hâline döner ve sahnelerde öyle görünür. Finalde kalan iki doz fotokopi makinesinin toner haznesine boşaltılır, makine çöker ve şehirdeki bütün mürekkep silinir.
