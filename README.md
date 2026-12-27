# ClearBill + Stripe Checkout (Netlify)

## İçerik
- `index.html` — ClearBill ön yüz (OCR, grafik, itiraz metni, Stripe Checkout entegrasyonu)
- `netlify/functions/create-checkout-session.js` — Güvenli Stripe Checkout oturumu oluşturur
- `netlify/functions/verify-session.js` — Ödeme sonrası `session_id` doğrulaması yapar
- `netlify.toml` & `package.json` — Netlify kurulum dosyaları

## Kurulum Adımları
1. Bu klasörü bir GitHub reposuna yükle ve **Netlify**'a bağla.
2. Netlify → **Site configuration → Environment variables** bölümüne şu değişkenleri ekle:
   - `STRIPE_SECRET_KEY` = Stripe Dashboard'dan `sk_test_...` (test için) veya `sk_live_...` (canlı için)
   - `APP_URL` = sitenin canlı adresi (ör. `https://clearbill.netlify.app`)
   - `DISPUTE_PRICE_CENTS` = opsiyonel kuruş cinsinden fiyat (varsayılan `900` yani **$9.00**)
3. Yeniden deploy et. Kullanıcılar **Continue to Stripe Checkout** butonuna bastığında gerçek Stripe ödeme ekranına (Kart, Apple Pay, Google Pay) yönlendirilir ve ödeme onaylanınca **Dispute note** otomatik açılır.
