# Updating Portfolio Contentful Integration

## Goal
Update the Contentful models and entries so:
- Field types match the intended data (images, CV file as Asset links).
- All entries use clean names like `socialLinks.json` instead of `bensSocialLinks.json`.
- Missing fields like `order` are added where needed.
- `age` is replaced with `birthDate` for future-proofing.
- Entry structure is consistent.
- We can upload content **one model at a time** using the Contentful Management API.
- Support multiple languages (English and French).

---

## 1. Update Content Models

### **1.1 Personal Information Model (`contentful_data/models/personalInformation.json`)**
**Changes:**
- Replace `age` field with `birthDate` (type: Date).
- Change `avatar` and `bannerImage` from `Symbol` to Asset links.
- Change `cvDownloadUrl` from `Symbol` to Asset link (rename to `cvAsset`).
- Add localization support for relevant fields.

### **1.2 Social Link Model (`contentful_data/models/socialLink.json`)**
**Changes:**
- Add `order` field.
- Add optional validation for `url` (regex).
- Add localization support for relevant fields.

### **1.3 Stat Model (`contentful_data/models/stat.json`)**
**Changes:**
- Add `startDate` field for dynamic calculation of years of experience.
- Add localization support for relevant fields.

---

## 2. Update Entry Files

- Ensure all entries use the correct file names:
  - `personalInformation.json`
  - `socialLinks.json`
  - `stats.json`

- Ensure **all entries use the same structure**:
```json
[
  {
    "content_type_id": "socialLink",
    "fields": {
      "name": { "en-US": "GitHub", "fr-CA": "GitHub" },
      "url": { "en-US": "https://github.com/username", "fr-CA": "https://github.com/username" },
      "icon": { "en-US": "github" },
      "order": { "en-US": 1 }
    }
  }
]
```

---

## 3. Switch File Paths to Asset Links

In entries like `personalInformation.json`, replace:
```json
"avatar": { "en-US": "/images/face-1.jpg" }
```
with:
```json
"avatar": { "en-US": { "sys": { "type": "Link", "linkType": "Asset", "id": "avatarAssetId" } } }
```
You'll need to **upload these images as assets** first via the Contentful Management API, then use their IDs here.

---

## 4. Upload Process (One Model at a Time)

1. **Create Model**
```bash
npx ts-node scripts/createModel.ts contentful_data/models/personalInformation.json
npx ts-node scripts/createModel.ts contentful_data/models/socialLink.json
npx ts-node scripts/createModel.ts contentful_data/models/stat.json
```

2. **Upload Assets (if needed)**
```bash
npx ts-node scripts/uploadAssets.ts
```

3. **Upload Entries**
```bash
npx ts-node scripts/uploadEntries.ts contentful_data/entries/personalInformation.json
npx ts-node scripts/uploadEntries.ts contentful_data/entries/socialLinks.json
npx ts-node scripts/uploadEntries.ts contentful_data/entries/stats.json
```

---

## 5. Localization
- Ensure that all content models and entries support both English (en-US) and French (fr-CA) locales.
- When fetching content in your application, specify the desired locale to retrieve the appropriate language version.

---

For detailed implementation steps and code examples, refer to the `contentful_setup.md` file in the `documentatation/cline_documents/` directory.
