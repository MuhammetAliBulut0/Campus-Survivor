# Campus Survivor — Test Raporu (14 Aralık 2026)

Oyunu iki farklı oyuncu gibi oynayan iki bot yazdım ve oyunun gerçek kodunun içinde çalıştırdım. Toplam 12 oyun oynandı. Her oyun en fazla 10 dakika (oyun içi süre) sürdü.

- **Usta oyuncu botu:** Zombilerden kaçıyor, kırmızı uyarı dairelerinden, hücum şeritlerinden ve terliklerden kaçıyor. En yakın tehdide nişan alıyor, kitap bitince kutu kırmaya gidiyor, jeton topluyor. Ultiyi kalabalığa ya da bossa kullanıyor, yükseltmeleri mantıklı sırayla seçiyor (Çoklu Atış, Atış Hızı, Hasar…).
- **Kötü oyuncu botu:** Rastgele yönlere yürüyor, sık sık zombilerin üstüne gidiyor, ateş tuşunu hiç bırakmıyor. Kaçmıyor, kutu kırmayı düşünmüyor, ultiyi neredeyse hiç kullanmıyor, yükseltmeleri rastgele seçiyor.

## 1. Test — Usta oyuncu (Orta, Bölüm 1: Kampüs, 3 oyun)

| Oyun | Sonuç | Ulaştığı dalga | Süre | Aldığı darbe | Öldürdüğü | Kitabı boş geçen süre |
|---|---|---|---|---|---|---|
| 1 | Öldü | 9 | 5 dk 22 sn | 4 | 178 | %50 |
| 2 | **Bölümü bitirdi** | 10 | 6 dk 32 sn | 3 | 256 | %55 |
| 3 | Öldü (son bossta) | 10 | 6 dk 31 sn | 7 | 246 | %29 |

**Analiz:**
- Dalgalar istediğimiz gibi akıyor: her dalga 26–35 saniye sürüyor, oyun hiç durmuyor.
- **En büyük sorun kitap.** Usta oyuncu bile sürenin yarısında çantası boş dolaşıyor, sadece %13–18 oranında ateş edebiliyor. Atış hızı yükseltmesi aldıkça kitap daha da hızlı bitiyor. Yani yükseltme almak bir yerde cezalandırıcı hissettiriyor.
- **5. dalgadaki Bekçi Baba çok uzun sürüyor:** 78–108 saniye, normal bir dalganın 3–4 katı. Bunun ana sebebi de kitap kıtlığı. Boss canı değil, oyuncunun ateş edememesi.
- 10. dalgadaki boss 65 saniyede yenildi. Bu kabul edilebilir.
- Ölümler hep kalabalık bir anda kitap bitmişken geliyor. Oyuncu "çok zor" değil "elim kolum bağlı" diye hissedebilir.

## 2. Test — Kötü oyuncu (Orta, Bölüm 1: Kampüs, 3 oyun)

| Oyun | Sonuç | Ulaştığı dalga | Süre | Aldığı darbe | Öldürdüğü | Kitabı boş geçen süre |
|---|---|---|---|---|---|---|
| 1 | Öldü | 2 | 39 sn | 3 | 13 | %76 |
| 2 | Öldü | 2 | 33 sn | 3 | 8 | %69 |
| 3 | Öldü | 3 | 57 sn | 4 | 17 | %74 |

Aynı bot **Kolay** modda da iki kez oynadı: 36 ve 79 saniyede, 2. ve 3. dalgada öldü.

**Analiz:**
- **Kafa dağıtmak için giren oyuncu 1 dakika dolmadan ölüyor.** Kolay modda bile durum değişmiyor. Bu, oyunun "kafa dağıtmalık" hedefiyle çelişiyor.
- Ateş tuşunu basılı tutan oyuncunun çantası 20 kitapla birkaç saniyede bitiyor, sonra 0'a yakın kalıyor. Çünkü ateş etmeyi bırakmadan kitap dolmuyor ve bu kural oyunda hiçbir yerde anlatılmıyor.
- Darbeler peş peşe geliyor: 3 can 30–40 saniyede gidiyor.

## Ek testler

| Bot | Zorluk | Bölüm | Sonuç | Dalga | Not |
|---|---|---|---|---|---|
| Usta | Orta | 5 (Ev) | Bitirdi | 10 | Fotokopi Makinesi 40 saniyede yenildi, 7 darbe aldı |
| Usta | Orta | 5 (Ev) | Öldü | 5 | Bisikletli çocuklar ve kâğıt yağmuru zor |
| Usta | Zor | 3 (Çarşı) | Öldü | 4 | 1,5 dakika |
| Usta | Ekstra zor | 1 | Öldü | 3 | Tek can, 1 darbede bitti (beklenen) |

## Müzik testi

Dört müzik teması ayrıca kaydedilip ölçüldü. Hepsi duyulabilir seviyede ve hiçbiri cızırdamıyor (en yüksek tepe 0,35; sınır 1,0). Menü müziği kasıtlı olarak daha sessiz. Gerçek kulakla dinleme senin testinde olacak.

| Tema | Ortalama ses (RMS) | En yüksek tepe |
|---|---|---|
| Gündüz | 0,022 | 0,32 |
| Gece | 0,018 | 0,35 |
| Boss | 0,029 | 0,32 |
| Menü | 0,009 | 0,11 |

## Hatalar

12 oyun boyunca hiçbir kod hatası çıkmadı. Botların takılma süresi de 0–4 saniye arasında, yani haritalarda oyuncunun sıkışıp kaldığı bir yer yok.

## Önerilen düzeltmeler (onayını bekliyor)

1. **Kitap ekonomisi:** Ateş ederken de yavaşça kitap dolsun (ör. her 1 saniyede 1). Ateş etmeyince hızlı dolsun. Zombiler daha sık kitap düşürsün. Hedef: usta oyuncuda boş çanta süresi %15'in altında olsun.
2. **Yeni başlayanlara nefes:** İlk 2 dalga daha seyrek ve yavaş olsun. Darbe aldıktan sonraki dokunulmazlık süresi biraz uzasın. Kolay modda arada can çayı düşsün.
3. **Boss süresi:** Kitap sorunu düzelince Bekçi Baba'yı tekrar ölç. Hâlâ 60 saniyeyi geçiyorsa canını biraz azalt.
4. **Kuralı anlat:** HUD'da "Ateşi bırak, çanta dolsun" ipucu, kitap bitince bir kez gösterilsin.

---

# 2. Tur — Düzeltmelerden sonra (14 Aralık 2026)

**Yapılan değişiklikler:**
- **Ses dengesi:** Müzik eskisinin yaklaşık %40'ına indi. Ayarlar'a dört seviye eklendi: Kapalı, Düşük, Orta, Yüksek; varsayılan Orta. Ateş sesi yükseltildi, kükreme, boss, çan ve vuruş sesleri kısıldı.
- **Kitap ekonomisi:**
  - Ateş ederken de kitap doluyor: Kolay'da 0,6, Orta'da 0,9, Zor'da 1,1 saniyede 1 kitap. Ateşi bırakınca daha hızlı doluyor.
  - Zombilerin kitap düşürme ihtimali %17'den %34'e çıktı.
- **Yeni başlayanlara nefes:**
  - İlk 2 dalgada %30 daha az zombi geliyor, zombiler %15 daha yavaş.
  - Darbe sonrası dokunulmazlık 1,3 saniyeden 1,8 saniyeye çıktı (Kolay'da 2 saniye).
  - Kolay modda zombilerden %5 ihtimalle can çayı düşüyor.
- **İpucu:** Çanta ilk boşaldığında bir kez "Çanta boş! Ateşi bir an bırak, çanta hızla dolsun" uyarısı çıkıyor.

## Usta oyuncu (Orta, Kampüs)

| | 1. tur | 2. tur |
|---|---|---|
| Bölümü bitirme | 3'te 1 | **3'te 2** |
| Çantanın boş kaldığı süre | %29–55 | **%11–22** |
| Ateş edebildiği süre | %13–18 | **%26–33** |
| Bekçi Baba (5. dalga) | 78–108 sn | **27–56 sn** |

## Kötü oyuncu

| | 1. tur | 2. tur |
|---|---|---|
| Orta: hayatta kalma | 33–57 sn (2.–3. dalga) | **60–121 sn (3.–5. dalga)** |
| Kolay: hayatta kalma | 36–79 sn | **85–142 sn (4.–5. dalga)** |

## Diğer

| Bot | Zorluk | Bölüm | 1. tur | 2. tur |
|---|---|---|---|---|
| Usta | Zor | Çarşı | 4. dalga, 95 sn | **5. dalga, 157 sn** |
| Usta | Ekstra | Kampüs | 3. dalga, 57 sn | **7. dalga, 263 sn** |
| Usta | Orta | Ev | 1 bitirdi, 1 öldü (5. dalga) | 2 kez öldü (5. ve 10. dalga) |

**Yorum:**
- Kitap sorunu büyük ölçüde çözüldü. Bekçi Baba artık 1 dakikanın altında yeniliyor.
- Kötü oyuncu artık 1–2,5 dakika oynayabiliyor. Bu, oyunun "kafa dağıtmalık" hedefine daha yakın. Ama bu bot bilerek zombilerin üstüne yürüyor ve tuşu hiç bırakmıyor, gerçek bir acemi daha uzun dayanır.
- **Hâlâ zor olan yer 5. bölüm (Ev).** Bisikletli çocuklar ve kâğıt yağmuru usta botu bile yoruyor, çantası %32–42 oranında boş kalıyor. Bir sonraki turda Ev bölümü ayrıca dengelenebilir.
- 12 oyunda hiçbir kod hatası çıkmadı.

---

# 3. Tur — 5 bilgisayar + 5 telefon test oyuncusu (14 Aralık 2026)

**Bu turdaki değişiklikler:**
- **Bosslar:** Ağaçları deviriyorlar (ağaç devrilir, yere düşer, sonra kaybolur). Bank, lamba, tezgâh, araba ve cüce gibi eşyaların içinden geçip kutuları parçalıyorlar. Artık takılıp oyuncuyu beklemiyorlar. Çeşme, saat kulesi, evler gibi büyük yapılar hâlâ engel.
- **Ses ayarları:** Ayarlar'da Genel ses, Müzik ve Efektler için ayrı kaydırıcılar var (0–100). Ses Açık/Kapalı düğmesi de duruyor.
- **Bilgisayar kontrolü:** Sağ tık + sürükle (ya da Q/E) kamerayı kitap harcamadan çeviriyor. Sol tık kitap atıyor.

Her test oyuncusu gerçek fare, klavye ve çoklu dokunma olaylarıyla oynadı: yürüme, kitap atma, kamerayı çevirme, ulti ve ayarlar.

| Oyuncu | Cihaz | Oynama şekli | Sonuç |
|---|---|---|---|
| D1 Ayşe | Bilgisayar 1920×1080 | WASD + sol tık, girişi izledi | ✅ Her şey çalıştı |
| D2 Mert | Bilgisayar 1366×768 | Sağ tıkla bakarak | ✅ Bakarken kitap gitmedi (20→20) |
| D3 Can | Bilgisayar 1280×720 | Otomatik atış | ✅ |
| D4 Zeynep | Bilgisayar 1440×900 | Birinci şahıs kamera | ✅ |
| D5 Emre | Bilgisayar 1024×768 | Sadece klavye (WASD + J) | ✅ |
| P1 Elif | iPhone SE (küçük ekran) | Joystick + ateş, girişi izledi | ⚠️ → ✅ düzeltildi |
| P2 Burak | iPhone 13 | Joystick + ateş + kaydırarak bakış | ⚠️ → ✅ düzeltildi |
| P3 Selin | Pixel 7 | Ateş düğmesine hızlı hızlı dokunma | ❌ → ✅ düzeltildi |
| P4 Deniz | Galaxy S9+ yatay | Yatay ekranda oynama | ❌ → ✅ düzeltildi |
| P5 Kerem | iPad Mini | Joystick + ateş | ✅ |

**Bulunan ve düzeltilen hatalar:**
1. **Telefonda ayarlarda Geri düğmesine ulaşılamıyordu.** Oyun alanı ekrandan uzun kalıyordu. Küçük ekranlarda üstteki başlık gizlendi, oyun tam ekrana oturdu. Uzun menüler artık kaydırılabiliyor.
2. **Yatay telefonda üst bilgiler (can, dalga, radar, duraklat) ekran dışına taşıyordu.** Yatay ekranda oyun tam ekran oluyor, düğmeler küçülüyor.
3. **Duraklat düğmesi küçük ekranlarda 12 piksele kadar eziliyordu.** Artık hep 44 piksel.
4. **iPhone SE'de radar dalga yazısının üstüne biniyordu.** Çok dar ekranlarda radar ve yazılar küçülüyor.
5. **Ateş düğmesine hızlıca dokununca kitap atılmıyordu.** 8 dokunuşta 0 kitap gidiyordu. Artık her dokunuş bir atış sayılıyor (8 dokunuşta 5 kitap; atış hızı sınırı kadar).

**Denge kontrolü (botlar, 12 oyun):** Usta bot Kampüs'ü 3'te 2 kez ve Zor modda Çarşı'yı bitirdi. Bekçi Baba 35–63 saniye sürdü. Kötü oyuncu Orta'da 1–2 dakika, Kolay'da 2–2,5 dakika dayandı. Hiç kod hatası çıkmadı.

**Not:** Bunlar otomatik testler. Gerçek parmak hissini, telefonun ısınmasını ve kare hızını ancak gerçek cihazda görebiliriz.

---

# 4. Tur — Büyük içerik güncellemesi (15 Aralık 2026)

**Eklenenler:**
- **8 yeni kostüm, 24 yeni ulti:**
  - Boss kostümleri ilgili bölüm bitince açılır: Bekçi Baba, Şoför, Pazarcı, Nazmiye Teyze, Fotokopi Makinesi.
  - Jetonla alınanlar: Simitçi Martı, Yemekhane Ablası, Dinozor.
- **Kış Festivali bölümü:** 1. bölümden sonra açılır. Karlı kampüs, kar yağışı, buz pisti ve festival tezgâhları var. Kitaplar kar topu oluyor. Kardan adam zombiler kar topu atıyor, patenli zombiler kayarak geliyor. Boss Dev Kardan Adam.
- **Yeni modlar:**
  - Günün Meydan Okuması: her gün değişen kural, 8 dalga.
  - Efe'yi Koru: 8 dalga.
  - Elektrik Kesintisi: karanlık harita, el feneri.
  - Bilgi Yarışması: her dalga sonrası soru.
- **Karabaş:** Yanında koşuyor, yerdeki jeton ve kitapları getiriyor, yakındaki zombileri ısırıyor. Ayarlardan kapatılabilir.
- **12 rozet, günlük giriş ödülü** (seri büyüdükçe artan jeton).

**Testler:**

| Test | Sonuç |
|---|---|
| 24 yeni ultinin hepsi tek tek çalıştırıldı | ✅ Hata yok |
| 8 kostüm dükkânda önizlendi | ✅ |
| Kış Festivali: harita, kar, yeni zombiler, boss | ✅ |
| Günün Meydan Okuması (usta bot) | ✅ 8 dalgayı bitirdi |
| Efe'yi Koru (usta bot) | 6. dalgada Efe yenildi (zor ama mümkün) |
| Elektrik Kesintisi (usta bot) | 10. dalgaya ulaştı |
| Bilgi Yarışması | ✅ Soru çıkıyor, doğru cevap ultiyi dolduruyor |
| 5 bilgisayar + 5 telefon test oyuncusu | ✅ 10/10, yerleşim sorunu yok |
| Denge (12 bot oyunu) | Usta bot Kampüs'ü 3/3 bitirdi (Karabaş'ın yardımıyla), kötü oyuncu 1–2 dakika dayandı |

Hiçbir testte kod hatası çıkmadı.

## 5. tur · Grafik yenileme FAZ 1

Bu turun bütün sonuçları ve ölçümleri [GRAFIK_FAZ1.md](GRAFIK_FAZ1.md) dosyasında. Ham veriler: `sim_results_v5.json`, `device_results_v5.json`.

## 6. tur · Hata avı (rastgele oyuncu testi)

Bildirilen hatalar:
1. **Kol havada kalıyor:** Kitap atış animasyonu oyunun zamanlayıcısına bağlıydı. Oyun durduğunda (ara sahne, duraklatma, bölüm sonu) zamanlayıcı da donuyor, karakter atışın ortasında kalıyordu. Animasyon artık kendi saatiyle tamamlanıyor. Seri atışta da daha kısa ve alçak bir atış hareketi kullanılıyor; ölçümde kol zamanın sadece %3'ünde yukarıda. Menüdeki el sallama sürekli değil, ara ara yapılıyor.
2. **Karakter kendi kendine yürüyor:** Tuş ve joystick durumu ekranlar arasında taşınabiliyordu. Tuşlar artık sadece oyun sırasında okunuyor; her menü, ara sahne, seviye ve duraklatma ekranında girişler sıfırlanıyor; pencere odak kaybında ve sekme gizlendiğinde de sıfırlanıyor. Oyun alanında tarayıcının sağ tık menüsü kapatıldı; bu menü açıkken bırakılan tuşun sinyali kaybolabiliyordu ve en olası sebep buydu.
3. **Görünüm editörü:** Karakter arkasını dönüyor ve paneli kapatıyordu; artık kameraya dönük ve tamamen görünüyor. Kıvırcık saçtaki koyu kontur lekeleri giderildi.

Rastgele oyuncu testi (`tests/fuzz.py`): Her oturumda rastgele tuş/fare/dokunmatik hareketleri, iki parmak, ulti, duraklatma, kalite değiştirme, seviye kartları, quiz cevapları, bölüm sonu ve yeniden başlama yapılıyor. Her hareketten sonra hiçbir şeye basılmazken karakterin yerinde durduğu, takılı tuş/joystick olmadığı ve kolun havada kalmadığı kontrol ediliyor.
- 1. tur: 3 cihaz profili (masaüstü, telefon, tablet) × 12 mod (6 bölüm + 6 mod), 36 oturum. JS hatası, takılı tuş, kendi kendine yürüme ve takılan ekran yok. 6 uyarı test betiğinin kendi zamanlama hatasıydı, betik düzeltildi.
- 2. tur (son düzeltmelerle): Masaüstü (Düşük) ve telefon (Orta) için 24 oturum, sorun 0.
- 10 cihaz test oyuncusu: geçti (D3 otomatik atış, bilinen headless kare hızı farkı).
- Hızlı bot testi: usta bot Kampüs'ü 3 oyunun 3'ünde bitirdi.
- Gözle kontrol: menü, dolap, görünüm editörü (4 saç stili), FPS/kuş bakışı kamera, Çoğalt ultisi, gece, boss, 6 harita (`tests/visual.py`).
