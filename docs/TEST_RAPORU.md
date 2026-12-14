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
