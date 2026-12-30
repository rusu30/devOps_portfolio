# Client Ready Kit — Website + Billing (SAMPLE)

Ready-made template. Client आला की फक्त `config.js` बदला — नाव, phone, services, prices, items. Website + billing दोन्ही तयार.

## Files
- `index.html` — client website (services, prices, WhatsApp order, call)
- `billing.html` — billing software (tap item → bill → print, daily total, bills saved on device)
- `config.js` — **फक्त ही file बदला** (business name, phone, address, services, item prices, GST %)
- `style.css` — design (बदलायची गरज नाही)

## New client — 5 minute setup
1. या folder ची copy करा, client चं नाव द्या.
2. `config.js` उघडा: `businessName`, `phone` (WhatsApp, country code सह, + नाही), `address`, `services`, `items` बदला.
3. SAMPLE ribbon काढायचा असेल तर `index.html` + `billing.html` मधली `<div class="sample">SAMPLE</div>` line delete करा. (Client ला दाखवताना SAMPLE ठेवा, payment नंतर काढा.)
4. Deploy करा (खाली free options) → link client ला पाठवा.

## Free deploy — 3 options (₹0)
### Option 1: Netlify Drop (सगळ्यात सोपा, 1 minute)
1. https://app.netlify.com/drop उघडा
2. हा पूर्ण folder drag-drop करा
3. Link लगेच मिळते. Billing: `link/billing.html`

### Option 2: Vercel
1. https://vercel.com → Add New Project → folder upload / GitHub repo connect
2. Deploy → link मिळते

### Option 3: GitHub Pages
1. GitHub वर new repo → या 4 files upload
2. Settings → Pages → Branch: main → Save
3. Link: `https://username.github.io/repo-name/`

### Option 4: InfinityFree (free subdomain + hosting)
1. https://www.infinityfree.com → sign up → free subdomain
2. File Manager / FTP ने 4 files `htdocs` मध्ये upload

## Billing कसं वापरायचं
- Item वर tap → bill मध्ये add. +/− ने quantity.
- Custom item: नाव + price टाकून Add.
- Discount ₹ टाका. GST हवा असेल तर config मध्ये `gstPercent` set करा (उदा. 5).
- **Save Bill** → bill त्या phone/computer वर save (localStorage). **Print Bill** → printer / PDF.
- Daily total + saved bills list आपोआप दिसते.
- Note: bills फक्त त्याच device/browser वर राहतात. Device बदलला तर जुने bills दिसणार नाहीत — रोज print/PDF ठेवायला सांगा.

## Honest limits (client ला खरं सांगा)
- ही static website आहे — online payment / login नाही.
- Billing data cloud वर नाही, device वरच आहे.
- स्वतःचा domain (उदा. shopname.in) हवा असेल तर client ने domain विकत घ्यायचा, आपण connect करून देऊ.
- Fake reviews नाहीत — SAMPLE label demo वर राहील.

## Upgrade (30 Dec 2026) — Full mobile website + app
- Website: sticky menu (mobile hamburger), hero, services with WhatsApp order, booking form → WhatsApp message, call button, Google Maps directions, mobile bottom app-nav (Home/Services/Book/Call/WhatsApp), PWA manifest (Add to Home Screen).
- Billing: tap items, search, custom item, qty +/-, discount, GST, customer name+mobile, payment mode (Cash/UPI/Card/Udhar), Save (device), Print/PDF, WhatsApp bill to customer, daily total + history, mobile sticky total bar.
- Test: JS syntax pass (node --check), viewport + mobile breakpoints present. Visual browser screenshot not taken (no browser binary in this VM) — open index.html on phone to see.
