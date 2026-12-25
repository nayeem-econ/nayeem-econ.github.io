# Md. Nayeem Hasan Pramanik — Academic Website

Live address (after setup): **https://nayeem-econ.github.io**

## ফাইলগুলো কী

| ফাইল | কাজ |
|---|---|
| `data.js` | **সব লেখা এখানে।** পেপার, নিউজ, শিক্ষা, স্কিল—সব আপডেট এই একটা ফাইলে |
| `index.html`, `style.css`, `main.js` | ওয়েবসাইটের ডিজাইন ও কোড (সাধারণত হাত দিতে হবে না) |
| `cv.html` | data.js থেকে বানানো প্রিন্টযোগ্য CV |
| `assets/img/md-nayeem-hasan-pramanik.jpg` | প্রোফাইল ছবি (নামে ফাইল, Google Images-এর জন্য) |
| Google Drive (Restricted) | "Request CV" বাটনের CV; লিংক data.js-এর `cv:`-এ |
| `assets/papers/` | পেপারের PDF |

## প্রথমবার লাইভ করা (একবারই)

1. github.com-এ `nayeem-econ` অ্যাকাউন্টে লগইন করুন → উপরে ডানে **+** → **New repository**।
2. Repository name হুবহু লিখুন: `nayeem-econ.github.io` → **Public** রাখুন → **Create repository**।
3. নতুন repo-তে **uploading an existing file** লিংকে ক্লিক করুন।
4. zip খুলে ভেতরের **সব ফাইল ও ফোল্ডার** (index.html, data.js, assets ফোল্ডার ইত্যাদি) টেনে এনে ছেড়ে দিন। zip ফাইলটা নিজে নয়, ভেতরের জিনিসগুলো।
5. নিচে **Commit changes** চাপুন।
6. **Settings → Pages**-এ গিয়ে দেখুন: Source = "Deploy from a branch", Branch = `main` / `(root)` → **Save**।
7. ১–৩ মিনিট পর https://nayeem-econ.github.io খুললেই সাইট দেখা যাবে।

## ORCID থেকে নিজে নিজে আপডেট

সাইট প্রতিবার খোলার সময় আপনার ORCID রেকর্ড (0000-0001-8731-4042) দেখে নেয়:

- **নতুন পেপার:** ORCID-এ নতুন পেপার এলে সাইটের Publications-এ নিজেই যোগ হয়, সাথে Recent updates-এ একটা নিউজ লাইন, আর Journal articles সংখ্যাও বাড়ে। DOI থাকলে লেখকের নাম, জার্নাল, তারিখ Crossref থেকে আসে।
- **Peer review:** ORCID-এ নতুন রিভিউ এলে "Peer review" তালিকায় নিজেই যোগ ও গণনা হয়।
- data.js-এ আগে থেকে থাকা পেপার (DOI বা শিরোনাম মিলিয়ে) দুবার দেখাবে না।
- ORCID বন্ধ থাকলে সাইট শুধু data.js দেখায়, কিছু ভাঙে না।

ভালো রাখতে:
1. ORCID-এ Crossref-এর auto-update অনুমতি চালু রাখুন (ORCID inbox-এ Crossref-এর মেসেজ এলে **Grant permission**)। তাহলে DOI-ওয়ালা নতুন পেপার নিজেই ORCID-এ আসে।
2. DOI ছাড়া পেপার (যেমন JHSS) ORCID-এ **Works → Add → Add manually** দিয়ে যোগ করুন, লেখকদের নামসহ।
3. Key finding, Scopus Q1 ব্যাজ বা PDF দেখাতে চাইলে পেপারটা data.js-এর `publications:`-এ যোগ করুন (DOI একই রাখুন)। তখন data.js-এর লেখাটাই দেখাবে।
4. বন্ধ করতে: data.js-এ `orcidSync: true` বদলে `orcidSync: false`।

ResearchGate ও Google Scholar-এর কোনো খোলা API নেই, তাই এগুলো থেকে স্বয়ংক্রিয় আপডেট সম্ভব নয়। ORCID-ই নির্ভরযোগ্য পথ।

## Under review তালিকা (Google Doc থেকে নিজে নিজে সংখ্যা)

"Under review & ongoing" ট্যাবের পুরো তালিকা একটা Restricted Google Doc-এ থাকে। সাইটে শুধু সংখ্যা (Under review / Ready to submit / In progress) আর "Last updated" তারিখ দেখায়, আর সেগুলো ডক থেকেই নিজে আসে।

**একবারের সেটআপ:**
1. Google Doc খুলুন → **Extensions → Apps Script**।
2. ভেতরের সব মুছে `tools/google-doc-pipeline-sync.gs` ফাইলের পুরো লেখা পেস্ট করুন → Save।
3. উপরে function `setup` বেছে **Run** → অনুমতি চাইলে: অ্যাকাউন্ট → Advanced → Go to project → Allow।
4. **Deploy → New deployment** → ⚙️ → **Web app** → Execute as: **Me**, Who has access: **Anyone** → Deploy।
5. যে "Web app" লিংক আসে (শেষে `/exec`), সেটা data.js-এ `manuscriptDoc` অংশে `countsUrl: ""`-এর ভেতরে বসান।

**পরে ডক আপডেট করতে:**
- নতুন পেপার = সঠিক টেবিলে নতুন একটা row। খালি row গোনা হয় না।
- সেকশনের শিরোনাম ("1. Under review", "2. Ready to submit", "3. In progress…", "4. PhD…") বদলাবেন না।
- ডকের মেনু **Research pipeline → Refresh numbers and date** চাপলে ডকের উপরের সংখ্যা আর তারিখও ঠিক হয়।
- সাইটে ৫ মিনিটের মধ্যে নতুন সংখ্যা দেখায়। Script-এর লিংকে শুধু সংখ্যা আর তারিখ থাকে, পেপারের নাম কখনো যায় না।

## পরে আপডেট করা (মোবাইল থেকেও হয়)

**সেকশনের সংক্ষেপ:** সাইট খুললে About আর Contact ছাড়া প্রতিটা সেকশন বন্ধ থাকে, শুধু সংক্ষেপ দেখায়; ক্লিক করলে বিস্তারিত খোলে। সংক্ষেপটা data.js থেকে নিজে তৈরি হয়, আলাদা করে লিখতে হয় না। কাউকে সরাসরি একটা সেকশন পাঠাতে লিংক দিন এভাবে: `https://nayeem-econ.github.io/#publications`।

**নতুন পেপার/নিউজ যোগ করতে:**
1. repo-তে `data.js` খুলুন → পেন্সিল (✏️ Edit) আইকন।
2. যে লিস্টে যোগ করবেন (যেমন `news:` বা `publications:`), সেখানে আগের একটা `{ ... },` ব্লক কপি করে লিস্টের **একদম উপরে** পেস্ট করুন, লেখা বদলান।
3. **Commit changes** → ১–২ মিনিটে সাইট আপডেট।

নিয়ম: লেখা থাকবে `"..."` কোটেশনের ভেতরে, প্রতিটা `{ }` ব্লকের পরে কমা `,` থাকবে।

**ছবি/PDF যোগ করতে:** `assets/img/` বা `assets/papers/` ফোল্ডারে ঢুকে **Add file → Upload files**। তারপর data.js-এ সেই ফাইলের পথ লিখুন, যেমন `pdf: "assets/papers/new-paper.pdf"`।

**গ্যালারিতে ছবি:** `assets/img/gallery/` ফোল্ডারে ছবি আপলোড করে data.js-এর `gallery:` লিস্টে এভাবে লিখুন (category অনুযায়ী ফিল্টার বাটন নিজে থেকেই তৈরি হবে):
`{ src: "assets/img/gallery/jamalpur-1.jpg", title: "MIXTAPE survey", caption: "Household interview in Melandaha, Jamalpur", category: "Fieldwork" },`

**ফিল্ডওয়ার্ক কার্ডের ছবি:** data.js-এর `fieldwork` অংশে `photos: ["assets/img/gallery/jamalpur-1.jpg"]` লিখলে কার্ডের উপরের নকশার জায়গায় ছবিটা বসবে।

**নতুন সার্টিফিকেট:** সার্টিফিকেটের ছবি (JPG) `assets/img/certificates/` ফোল্ডারে আপলোড করুন। তারপর data.js-এর `training:` লিস্টের উপরে এভাবে লিখুন:
`{ date: "Jan 2027", title: "Training-er nam", org: "Ayojok protishthan", type: "Training", text: "Ek line-er bornona.", cert: "assets/img/certificates/new-cert.jpg" },`
`cert:` দিলে কার্ডে ছবি আর "View certificate" বাটন নিজে থেকেই আসবে।

**Scopus / Web of Science লিংক:** data.js-এর `links:` অংশে `{ label: "Scopus", url: "" }`-এর `""`-এর ভেতরে লিংক পেস্ট করুন। লিংক দিলেই বাটন দেখা যাবে।

**Under review পেপার:** data.js-এর `manuscripts: [` লাইনের নিচে লিখুন:
`{ title: "Paper title", authors: "Pramanik, M. N. H., & Islam, A. H. M. S.", journal: "Journal name", status: "Under review", year: "2026" },`

**রেফারেন্সের ছবি:** ছবি `assets/img/references/` ফোল্ডারে আপলোড করে `references:` অংশে সেই ব্যক্তির `photo: ""`-এর ভেতরে পথ লিখুন, যেমন `photo: "assets/img/references/saiful-islam.jpg"`।

**Stats (৬, ৪, ২, ৩ সংখ্যাগুলো):** এগুলো এখন data.js থেকে নিজে নিজে গোনা হয় (পেপার, Q1 পেপার, কনফারেন্স, প্রজেক্ট)। নতুন পেপার যোগ করলে সংখ্যা নিজেই বাড়বে, হাতে বদলাতে হবে না। নিজে সংখ্যা লিখতে চাইলে `stats:` অংশে `auto: "..."` মুছে `value: 7` লিখুন।

**CV (শুধু অনুমতি দিলে দেখা যায়):** CV এখন Google Drive-এ, শেয়ারিং **Restricted**। সাইটের "Request CV" বাটনে ক্লিক করলে Drive খোলে, সেখানে মানুষ access চায়, আপনার ইমেইলে অনুরোধ আসে, আপনি যাকে চান Viewer হিসেবে দেন। ডাউনলোড বন্ধ রাখতে: Share → ⚙️ → "Viewers and commenters can see the option to download, print, and copy" টিক তুলে দিন। **CV নতুন করতে:** Drive-এ ফাইলে ডান ক্লিক → File information → Manage versions → Upload new version। এতে লিংক একই থাকে, সাইটে কিছু বদলাতে হয় না। **CV-র PDF কখনো repo-তে আপলোড করবেন না**, repo public। (বিকল্প: সাইটের `/cv.html` খুলে Print → Save as PDF (A4); এটা data.js থেকে বানানো ছোট CV।)

**ছবি আপলোডের আগে:** ফোনের বড় ছবি (৩–৫ MB) সরাসরি দেবেন না। আগে ছোট করুন (লম্বা দিকে ১২০০–১৬০০ pixel, ৪০০ KB-এর নিচে), যেমন https://squoosh.app দিয়ে। নইলে মোবাইলে সাইট ধীরে খোলে।

কিছু ভুল হলে ভয় নেই: repo-র **History** থেকে আগের ভার্সনে ফিরে যাওয়া যায়।
