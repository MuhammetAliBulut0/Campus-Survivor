# Grafik yenileme · FAZ 1 raporu

Tarih: 26 Aralık 2026
Yedek: `yedek-grafik-oncesi` dalı (FAZ 1'den hemen önceki hâl, commit `8767b62`)

## 1. Eski grafikler neden amatör görünüyordu? (teknik analiz)

| Sorun | Neden | Etkisi |
|---|---|---|
| Karakterler "küre yığını" gibi | Her karakter 20–40 ayrı küre/silindirin üst üste konmasıyla yapılmıştı. Parçalar birbirine kaynamıyor, kesişim çizgileri görünüyordu. | Boyun, omuz ve bilek gibi geçişler yoktu. Eller ve ayaklar havada süzülüyordu. |
| Plastik görünüm | Toon shader 3 sert ton kullanıyordu ve gölge tarafı sadece griye dönüyordu. Rim ışığı ya da ortam kapanması (AO) yoktu. | Derinlik zayıftı, her şey oyuncak plastiği gibiydi. |
| Aşırı doygun, "varsayılan WebGL" renkleri | Renk yönetimi, ton eşleme ve renk düzenleme (color grading) yoktu. Çimen saf neon yeşildi. | Haritanın kendine ait bir atmosferi yoktu. |
| Boş harita | Düz, tek renk bir zemin üzerine rastgele nesneler yerleştirilmişti. Yollar düz kutulardı, ağaçlar düşük çözünürlüklü ikozahedronlardı. | Ortam bir hikâye anlatmıyordu. |
| Gölgeler | Statik gölge haritası kullanılıyordu. Karakterlerin yalnızca sert kenarlı gri bir daire gölgesi vardı. | Karakterler zemine "oturmuyordu". |
| Animasyon | Gövde sadece yukarı-aşağı sallanıyordu, ayaklar kayıyordu, ikincil hareket yoktu. Zombiler tek parça, sert ve büzülen bloklardı. | Hareketler robot gibiydi. |
| Kenar yumuşatma ve post-process yoktu | Doğrudan ekrana çiziliyordu. | Kenarlar tırtıklıydı, görüntü düz ve cansızdı. |

## 2. FAZ 1'de yapılanlar

### Render altyapısı (`src/gfx.js`)
- **Yeni toon shader:** Yumuşak iki bantlı ışık rampası ve mor-mavi tonlu gölge tarafı kullanıyor. Işık yönüne duyarlı bir **rim light** ekledim. Büyük yüzeylerde dünya-uzayı gürültüsüyle **"elle boyanmış" ton kırılması** oluşuyor. Bu, gerçek bir el boyaması doku değil, prosedürel bir yaklaşım.
- **Post-processing:**
  - Hafif **bloom**
  - **FXAA** ya da **4x MSAA**
  - Harita bazlı **color grading**: lift/gain, doygunluk, kontrast, gölge ve parlak alan renk tonu, vinyet
  - Yumuşak ton eşleme (tone mapping)
  - 24-bit derinlik tamponu
- **Kalite ayarları:** Düşük, Orta, Yüksek ve Ultra (Ayarlar menüsünde). Telefonda varsayılan Orta, bilgisayarda Yüksek.

  | | Düşük | Orta | Yüksek | Ultra |
  |---|---|---|---|---|
  | Post-process | yok | var | var | var |
  | Kenar yumuşatma | – | FXAA | MSAA | MSAA |
  | Gölge | statik | statik | oyuncuyu izleyen canlı gölge | canlı gölge, 4096 harita |
  | Çevre kontur çizgileri | kapalı | açık | açık | açık |
  | Çimen ve yaprak | az | normal | normal | yoğun |
- **Temas gölgesi:** Karakterlerin ve zombilerin altına yumuşak radyal temas gölgesi eklendi.
- **Admin paneli:** Gerçek cihazda ölçüm yapabilmek için "FPS göstergesi" eklendi. FPS, kalite seviyesi, draw call ve üçgen sayısını gösterir.

### Organik modelleme (`src/sdf.js`)
Modeller artık ayrı primitiflerin üst üste konmasıyla yapılmıyor. Kod içinde bir **SDF (signed distance field) modelleme + surface nets** sistemi yazdım:
- Şekiller **yumuşak birleşimle** (smooth union) tek, kesintisiz bir yüzey oluşturuyor.
- **Boya bölgeleri** ile dikiş, fermuar, sticker ve yanak gibi detaylar ekleniyor.
- **Oyma** ile yırtık etek ve çanak gibi girintiler yapılıyor.
- Her köşeye **baked ambient occlusion** hesaplanıyor.
- Kontur çizgileri model yüzeyinin normallerinden üretiliyor, bu yüzden kalınlıkları eşit.

### Ana karakter (`src/hero.js`)
- Yaklaşık 2,4 kafa boyunda chibi oranlar ve tek parça organik baş (yanaklar, kulaklar).
- Katmanlı saç: kâkül tutamları, yan tutamlar, parlama halkası. Dört saç stilinin dördü de yeniden yapıldı. Kısa saçta ahoge, topuzda topuz ve tokası, uzun saçta arka saç yaylı ikincil parça olarak hareket ediyor.
- Kapüşonlu sweatshirt: kapüşon rulosu, kanguru cebi, ip bağcıklar, reglan dikişleri, etek bandı.
- Detaylı spor ayakkabı: taban, burun, bağcıklar.
- Sırt çantası: fermuar çizgisi, ön cep, yan cepler, üç sticker, üstünden görünen üç kitap, askı halkası.
- Büyük, parlamalı **boyalı göz atlası**. Göz kırpma, mutlu (^^) ve acı (><) ifadeleri var. Kaşlar ve ağız ifadeye göre değişiyor.
- Görünüm editörü (ten, saç, göz rengi, saç stili) ve öğrencinin renk paletleri çalışmaya devam ediyor.

### Animasyonlar
Hiyerarşik rig kullanılıyor: kalça → gövde → baş/kollar/çanta, ayrıca bacaklar.
- **Idle:** Nefes alma, etrafa bakınma, göz kırpma.
- **Yürüme ve koşma:** Adım fazı gerçek kat edilen mesafeye bağlı, bu sayede ayak kayması büyük ölçüde azaldı. Koşarken öne eğilme, karşıt kol sallanması ve gövde bükülmesi var.
- **Kitap fırlatma:** Anticipation (geri çekilme ve hafif çömelme), tüm gövdenin dönmesi, follow-through. Kitap elde görünüyor.
- **Hasar:** Geriye savrulma, kollar açılıyor, gözler ><.
- **Ulti:** Zıplayıp 360° dönüş, kollar havada.
- **Zafer:** Bölüm bittiğinde zıplayıp yumruk kaldırma.
- **Yenilgi:** Geriye yığılma.
- **Dönüşler:** Yumuşak yön geçişi ve dönüşe doğru yatma.
- **İkincil hareket:** Çanta ve saç yay (spring) fiziğiyle sallanıyor.

### Öğrenci zombisi (`src/zombie-v2.js`)
- Kambur duruş ve asimetrik yüz: bir göz pörtlek, diğeri yarı kapalı ve sarkık. Mor göz altı torbaları, çarpık ağız ve tek diş var.
- Soluk yeşil ten, dağınık saç tutamları, kırmızı kulaklık.
- Yırtık etekli ve lekeli kapüşonlu, dizi yırtık kot pantolon, bağcığı çözük ayakkabı.
- Tek omza asılı yıpranmış çanta, elde kahve bardağı.
- **GPU uzuv animasyonu:** Zombiler instanced olarak çiziliyor. Bu yüzden her köşeye bir kemik numarası verdim ve uzuvları vertex shader'da döndürüyorum. Topallayan yürüyüş, sallanan baş, uzanan kol, oyuncuya yakınken saldırı hamlesi ve vurulunca geri savrulma var. Kontur çizgisi de aynı şekilde deforme oluyor.

### Karabaş (`src/dog.js`)
- Büyük baş, kahverengi kaş noktaları ve ağız, beyaz göğüs, kahverengi patiler.
- Kırmızı tasma ve üzerinde **"KARABAŞ"** yazılı altın künye.
- Koşu (gallop) bacak döngüsü, kulaklar ve kuyruk yay fiziğiyle hareket ediyor. Kuyruk, oyuncuya yaklaştıkça daha hızlı sallanıyor.
- Durduğunda oturuyor ve etrafına bakıyor. Koşarken dili dışarıda. Ağzında kitap taşıyor. Isırırken başını ileri atıyor.
- **Not:** Eşya getirme mekaniği eskisiyle aynı. Eşya yine anında oyuncuya geliyor, taşıma animasyonu sadece görsel (ayrıntı aşağıda).

### Kampüs haritası (`src/kampus.js`)
- **Boyalı zemin dokusu:**
  - Fırça darbeli çimen, biçilmiş çim şeritleri.
  - Taş döşemeli yollar, kenarlara taşan çimen, çatlaklar.
  - Mozaik desenli meydan, çiçek tarhı toprağı.
  - Ağaç altı gölgesi ve dökülmüş yapraklar, kahve lekeleri, nesnelerin altında AO lekeleri.
- **Fıskiye:** Organik model ve animasyonlu su (dalga ve köpük halkası).
- **Binalar:** Kaide, korniş, kat bantları, giriş sütunları ve saçak, basamaklar. Kapı yanlarında kulüp afişleri, duvarlarda sarmaşık.
- **Kampüs Kafe:** Çizgili tenteli büfe, menü panosu, şemsiyeli piknik masaları, masalarda kahve bardakları.
- **Diğer detaylar:**
  - Bisiklet parkı ve dört bisiklet, biri yere devrilmiş.
  - Afişli duyuru panoları: Robotik Kulübü, Tiyatro, Bahar Şenliği, Kayıp Kedi, Kodlama Gecesi.
  - Kampüs girişi: sütunlar, tabela, turnikeler.
  - Biri devrilmiş, kutular etrafa saçılmış bozuk otomatlar.
  - Yere saçılmış sınav kâğıtları (üzerlerinde "45" notu), kitaplar, devrilmiş kahve bardakları.
- **Ağaçlar:** Üç farklı yumuşak tepe şekli, kök genişlemeli gövde, rüzgârda salınma. Boss'ların ağaç devirmesi aynen çalışıyor.
- **Bitki örtüsü ve hava:** Rüzgârda dalgalanan çimen kümeleri ve çiçekler. Havada uçuşan yapraklar.
- **Uzakta İstanbul silüeti:** İki cami (kubbe ve minareler), bir kule, şehir blokları, tepeler. Silüet sise karışıyor.
- **Gün batımı paleti:** Turkuaz gökyüzü, şeftali ufuk, turuncu ve sıcak güneş, alçak açılı uzun gölgeler.

## 3. Korunanlar

Kayıt sistemi (`kzg3d-v2`), tüm mekanikler, bosslar, diğer haritalar, hikâye, kostümler ve ultiler, modlar, rozetler, dil desteği ve admin paneli değişmedi. Kampüs'te eski çarpışma noktaları (fıskiye, banklar, lambalar, ağaçlar, çit) aynı yerlerinde.

## 4. Ölçümler

Ölçüm ortamı: Headless Chromium + SwiftShader (yazılımsal GPU), 1280×720, Kampüs, 22 zombi. Değerler kare başınadır.

| | Draw call | Üçgen |
|---|---|---|
| Eski sürüm | ~110 | ~390 bin |
| Yeni · Düşük | 136 | 0,93 milyon |
| Yeni · Orta | 159 | 1,16 milyon |
| Yeni · Yüksek/Ultra | 247 | 1,73 milyon (her karede gölge geçişi dâhil) |

- **Yükleme süresi** (yazılımsal GPU'da): 1,9 sn → 4,5 sn. Artışın sebebi modellerin açılışta üretilmesi.
- **Gerçek cihaz FPS'i ölçülemedi.** SwiftShader işlemcide çizdiği için oradaki FPS değerleri gerçek bir GPU'yu yansıtmaz. Yeni sürüm aynı ortamda eskisinden yaklaşık 1,3–2,7 kat daha ağır.
- **Gerçek cihazda ölçmek için:** Ayarlar → Yönetici paneli → **FPS göstergesi**.
- FAZ 5'te mesh sadeleştirme (QEM), zombi LOD'u ve gerekirse ekran-uzayı kontur ile üçgen sayısını düşürmeyi planlıyorum.

## 5. Testler (bu sürüm)

- **Bot oyunları (12 oyun):**
  - Usta bot Kampüs'ü 3 oyunun 2'sinde bitirdi, üçüncüde 10. dalgada öldü.
  - Kötü oyuncu yaklaşık 100 saniye dayandı.
  - Çarşı/Zor bitti, Ekstra zor 5. dalgada öldü. Bunlar eski sürümle aynı aralıkta.
- **Köpeksiz kontrol (3+3 oyun):** Eski sürümde 10, 10 ve 10. dalgaya ulaşıldı. Yeni sürümde de 10, 10 ve 10.
- **Özellik turu:**
  - 24 ulti, kış haritası, modlar (Günlük, Efe, Yurt, Yarışma) ve rozetler: hata yok.
  - Boss ağaç devirme çalışıyor (26 → 25).
- **10 cihaz test oyuncusu:**
  - Atış, kamera, ulti, ekran yerleşimi ve Geri düğmesi geçti.
  - D3 (otomatik atış) 1,5 saniyelik pencerede atış yapmadı. Aynı test kare adımlamayla çalıştırıldığında eski ve yeni sürüm birebir aynı davranıyor, yani fark yazılımsal GPU'daki düşük kare hızından kaynaklanıyor.
- **Kalite ayarı:** Telefonda görünüyor, anında değişiyor, kayıtta kalıyor.

### Test sırasında bulunan ve düzeltilen sorunlar
1. **16-bit derinlik tamponu:** Post-process hedefi 16 bitlik derinlik kullanıyordu ve uzaktaki zemin arka plan düzlemiyle titreşiyordu (z-fighting). 24 bite geçirdim.
2. **Köpeğin eşya taşıması:** Gerçekten taşıma, eşyaların oyuncuya gelmesini geciktirdiği için çantanın boş kalma süresi uzuyordu. Eski anında teslim davranışını geri getirdim; taşıma artık sadece görsel.
3. **Yeni dekorların konumu:** Arenanın ortasına koyduğum büfe, masalar ve panolar kaçış alanını daralttı ve botlar 5. dalgada sıkıştı. Hepsini kenarlara taşıdım, turnikelerin çarpışmasını kaldırdım. Sonrasında sonuçlar eski sürümle eşitlendi.
4. **Yüz görünümü:** Yakın çekimde yüz çamurlu görünüyordu (fazla AO, kalabalık göğüs detayı). Karakterlere daha yumuşak bir gölge tonu verdim, gözleri büyüttüm, göğüsteki detayları sadeleştirdim.

## 6. Dürüst sınırlar

- **Blender veya hazır GLB modeller kullanılmadı.** Bu ortamda Blender yok ve dış sitelerden model indirilemiyor. Modeller kodla üretilen organik SDF yüzeyleri, yani basit primitif yığını değiller. Ama elle heykellenmiş modellerin inceliğinde de değiller.
- **Doku ve gölgeler:** El boyaması doku yerine prosedürel fırça gürültüsü ve boyalı zemin tuvali kullanıldı. AO ekran-uzayı (SSAO) değil, modellere önceden pişirilmiş (baked).
- **Cam yansıması:** Pencereler eski cam malzemesini kullanıyor. Kontrollü yansıma FAZ 3'e kaldı.
- **Kapsam dışı (FAZ 2–4):** Diğer zombiler, bosslar, diğer kostümler ve diğer haritalar eski grafikte duruyor. Ana menü ve arayüz değişmedi.
