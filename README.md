# Görev Yönetim Panosu

React ön yüzü ve Node.js (Express) arka yüzü olan görev panosu.

## Özellikler
- Görev ekleme ve silme
- Sürükle-bırak ile sütunlar arası taşıma
- Dokunmatik ekran için açılır listeden taşıma
- Görevleri sunucuda JSON dosyasında saklama

## Gereksinim
Node.js 22.12 veya üzeri.

## Çalıştırma
Birinci terminal (sunucu):
```
cd server
npm install
npm start
```
İkinci terminal (arayüz):
```
cd client
npm install
npm run dev
```
Tarayıcıda terminalde yazan adresi açın (genellikle http://localhost:5173).

## Test
```
cd server
npm test
```

> Not: Kullanıcı girişi yoktur. Yerel kullanım ve öğrenme içindir.
