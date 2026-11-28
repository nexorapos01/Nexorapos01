# Nexora — GitHub Pages (Free Hosting)

یہ فولڈر GitHub Pages پر مفت static website کے طور پر publish کرنے کے لیے تیار کیا گیا ہے۔

## GitHub پر upload کرنے کا طریقہ (موبائل سے بھی)

1. GitHub پر نیا repository بنائیں، مثلاً `nexora-pos`۔ اسے **Public** رکھیں تاکہ GitHub Free پر Pages استعمال ہو سکے۔
2. اس ZIP کے اندر `saas-pos-prototype` فولڈر کھولیں۔ اس فولڈر کے اندر موجود تمام فائلیں اور `.github` فولڈر repository کے root میں upload کریں۔
3. GitHub repository میں **Settings → Pages** کھولیں۔
4. **Build and deployment → Source** میں **GitHub Actions** منتخب کریں۔
5. **Actions** tab میں `Deploy Nexora to GitHub Pages` workflow چلنے دیں۔ پہلی deployment مکمل ہونے پر URL Actions/Pages میں دکھ جائے گا۔

عام project repository کا URL عموماً `https://USERNAME.github.io/REPOSITORY/` ہوگا۔ اگر repository کا نام `USERNAME.github.io` ہو تو URL `https://USERNAME.github.io/` ہوگا۔

## اہم

- یہ frontend demo ہے؛ local browser storage استعمال کرتا ہے۔
- GitHub Pages static hosting ہے، اس سے خودبخود cloud database، حقیقی login، multi-device sync، payment gateway یا subscription billing نہیں ملتی۔
- اپنے کاروبار کا حقیقی/حساس ڈیٹا اس demo میں محفوظ نہ کریں۔
