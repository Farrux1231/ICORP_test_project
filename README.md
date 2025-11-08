
Bu loyiha test uchun berilgan API (`https://test.icorp.uz/interview.php`) bilan o‘zaro HTTP-kommunikatsiyani amalga oshiruvchi **Node.js** skriptdir.  
Skript test topshirig‘ining barcha bosqichlarini bajaradi: POST orqali xabar yuborish, javobdan kod qismlarini olish, ularni birlashtirish va yakuniy xabarni chiqarish.

---


Test vazifasiga ko‘ra quyidagi bosqichlar bajariladi:

1. `POST` so‘rov `https://test.icorp.uz/interview.php` manziliga yuboriladi:
   - Body tarkibida `msg` va `url` maydonlari mavjud.
   - Javobda `part1` (kodning birinchi qismi) olinadi.
2. `GET` so‘rov `https://my-testproject-production.up.railway.app/get-code/get-part2` endpointiga yuboriladi:
   - Natija sifatida array ko‘rinishida kelgan javobdan `part2` (kodning ikkinchi qismi) olinadi.
3. `part1` va `part2` birlashtiriladi.
4. Shu kod `GET` parametri sifatida `https://test.icorp.uz/interview.php?code=` endpointiga yuboriladi.
5. Yakuniy javob (asl xabar) konsolga chiqariladi.

---

## Texnologiyalar

- **Node.js 18+**
- **node-fetch** (HTTP so‘rovlar uchun)

---

## Fayl tuzilmasi

```
project-folder/
│
├── main.js        # Asosiy skript (barcha amallar bitta faylda)
├── package.json   # Skriptni ishga tushirish uchun sozlama
└── README.md      # Loyihaning tavsifi (ushbu fayl)
```

---

## O‘rnatish va ishga tushirish

1. Loyihani klonlang yoki yuklab oling:
   ```bash
   git clone <repo-url>
   cd project-folder
   ```

2. Kerakli modullarni o‘rnating:
   ```bash
   npm install node-fetch
   ```

3. `package.json` faylida `"type": "module"` borligiga ishonch hosil qiling:

   ```json
   {
     "type": "module",
     "scripts": {
       "dev": "node --watch main.js"
     }
   }
   ```

4. Loyihani ishga tushiring:
   ```bash
   npm run dev
   ```

---

##  Natija

Konsolda quyidagiga o‘xshash chiqish paydo bo‘ladi:

```
part1: 05073ae2-3a5f-491e
part2: 4b8a91e
Combined code: 05073ae2-3a5f-491e4b8a91e
Final message: Congratulations! You have successfully completed the test.
```



## Bonus

- Barcha amallar **bitta fayl (main.js)** ichida bajarilgan.
- Kod **toza, soddalashtirilgan va async/await asosida** yozilgan.
- Ishga tushirish uchun **faqat bitta buyruq**:  
  ```bash
  npm run dev
  ```

---

## Muallif

**Farrukh Sanakulov**  
Backend / Fullstack Developer
