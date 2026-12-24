# SUREC_GOREV_ATAMA

## Amaç

Bu klasör, GGTT uygulamasındaki **normal Görev Atama** ekranının kodlarını ana uygulamadan ayrı bir yerde düzenlemek için hazırlanmıştır.

## Ekranda bulunan alanlar

- Görev başlığı
- Görev açıklaması
- Açıklama alanına görsel yapıştırma için ipucu ve önizleme alanı
- Sorumlu seçimi
  - Tümü
  - Gökhan Temiz
  - Gamze Temiz
  - Toprak Temiz
  - Tuğra Temiz
- Gönder düğmesi

## Dosyaların durumu

- `SUREC_GOREV_ATAMA.html`: Normal Görev Atama ekranına ait HTML parçası. Şu an yalnızca ekranın HTML yapısını içerir.
- `SUREC_GOREV_ATAMA.css`: Henüz oluşturulmadı.
- `SUREC_GOREV_ATAMA.js`: Henüz oluşturulmadı.
- `SUREC_GOREV_ATAMA_ACIKLAMA.md`: Bu açıklama dosyası.

## Kapsam dışında

- Tekrarlanan Görev Atama ekranı
- Zamanlı Görev Atama ekranı
- Ana ekran ve görev kartları
- Görev sohbeti ve raporlar

## Ortak kodlarla ilgili kural

Görsel yapıştırma ve sorumlu seçimi gibi işlevler başka ekranlarda da kullanılıyorsa, her ekranın hangi özelliği kullanacağı ayrı ayrı belirlenmelidir. Bir ekranda özelliğin bulunması diğer ekranlarda da etkin olmasını gerektirmez.

## Entegrasyon öncesi yapılacaklar

1. HTML parçasının ana uygulamadaki mevcut alanla eksiksiz eşleştiğini doğrula.
2. Yalnızca bu ekrana ait CSS kurallarını belirle ve ayır.
3. Görev oluşturma, sorumlu seçimi, görsel yapıştırma ve gönderme işlemlerinin JavaScript bağlantılarını belirle.
4. Firebase kayıt davranışını ve diğer ekranlarla ortak kullanılan işlevleri koru.
5. Modülü ana uygulamaya bağlamadan önce yerel test yap.
6. Diğer ekranların etkilenmediğini doğruladıktan sonra canlıya al.

## Önemli not

Bu klasör şu an **hazırlık aşamasındadır**. HTML parçası tek başına çalışan bir modül değildir. CSS, JavaScript ve ana uygulama bağlantıları tamamlanmadan `index.html` dosyasından mevcut ekran kaldırılmamalıdır.
