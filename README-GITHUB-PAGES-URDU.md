# Nexora — GitHub Pages پر مفت ویب سائٹ

یہ project GitHub Pages کے لیے static export اور GitHub Actions workflow کے ساتھ تیار ہے۔

## GitHub پر لگانے کا طریقہ

1. ZIP فائل اپنے موبائل یا کمپیوٹر میں **Extract** کریں۔
2. GitHub میں نیا repository بنائیں، مثلاً `nexora-pos`۔ GitHub Free پر Pages کے لیے اسے Public رکھیں۔
3. Extract کیے گئے فولڈر کے اندر موجود تمام فائلیں اور فولڈرز repository کے بالکل root میں upload کریں۔ خاص طور پر `.github` فولڈر بھی upload ہونا چاہیے۔ `app`، `public`، `package.json` وغیرہ براہِ راست root میں ہوں۔
4. Repository میں **Settings → Pages** کھولیں۔
5. **Build and deployment → Source** میں **GitHub Actions** منتخب کریں۔
6. **Actions** tab کھولیں۔ `Deploy Nexora to GitHub Pages` workflow خود چل جائے گا؛ ضرورت ہو تو **Run workflow** دبائیں۔
7. Build اور deploy کامیاب ہونے کے بعد **Settings → Pages** یا Actions deployment میں اپنی ویب سائٹ کا URL کھولیں۔

## ویب سائٹ کا URL

- عام repository، مثلاً `nexora-pos`: `https://YOUR-USERNAME.github.io/nexora-pos/`
- اگر repository کا نام عین `YOUR-USERNAME.github.io` ہو تو: `https://YOUR-USERNAME.github.io/`

Workflow repository کے نام کے مطابق base path خود ترتیب دیتا ہے۔

## ضروری وضاحت

- یہ Nexora کا frontend/demo ہے؛ ڈیٹا اسی browser/device کی Local Storage میں محفوظ ہوتا ہے۔
- GitHub Pages صرف static hosting ہے۔ اس سے حقیقی cloud database، login/authentication، مختلف devices کے درمیان sync، online payments یا subscription billing فعال نہیں ہوتے۔
- حقیقی کاروباری یا حساس ڈیٹا اس demo میں محفوظ نہ کریں۔
- ہر نئی تبدیلی GitHub پر push/upload کرنے کے بعد Actions دوبارہ build اور deploy کرے گا۔
