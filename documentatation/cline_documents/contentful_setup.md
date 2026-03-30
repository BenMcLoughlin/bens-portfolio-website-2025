# Connecting Portfolio Website to Contentful

## Prerequisites
1. Create a Contentful account at [https://www.contentful.com](https://www.contentful.com)
2. Create a new space in Contentful

## Steps

### 1. Install Dependencies
```bash
npm install contentful contentful-management
npm install --save-dev @types/mime-types
```

### 2. Environment Setup
Create or update `.env` file with Contentful credentials:
```env
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_access_token
CONTENTFUL_MANAGEMENT_TOKEN=your_management_token
```

### 3. Create Content Models
Use the Contentful Management API to create the following content models:
```bash
npx ts-node scripts/createModel.ts contentful_data/models/personalInformation.json
npx ts-node scripts/createModel.ts contentful_data/models/socialLink.json
npx ts-node scripts/createModel.ts contentful_data/models/stat.json
```

### 4. Upload Assets
Upload the necessary assets to Contentful:
```bash
npx ts-node scripts/uploadAssets.ts
```

### 5. Import Content
Import the prepared content entries:
```bash
npx ts-node scripts/uploadEntries.ts contentful_data/entries/personalInformation.json
npx ts-node scripts/uploadEntries.ts contentful_data/entries/socialLinks.json
npx ts-node scripts/uploadEntries.ts contentful_data/entries/stats.json
```

### 6. Create Contentful Client
Create a new file `src/lib/contentful.ts`:
```typescript
import { createClient } from 'contentful';

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export default client;
```

### 7. Update Data Fetching
Replace static content imports with Contentful data fetching:

```typescript
// Example for personal information
async function getPersonalInfo() {
  const response = await client.getEntries({
    content_type: 'personalInformation',
    limit: 1,
  });
  
  return response.items[0].fields;
}

// Example for social links
async function getSocialLinks() {
  const response = await client.getEntries({
    content_type: 'socialLink',
    order: 'fields.order',
  });
  
  return response.items.map(item => item.fields);
}

// Example for stats
async function getStats() {
  const response = await client.getEntries({
    content_type: 'stat',
  });
  
  return response.items.map(item => item.fields);
}
```

### 8. Update Components
Modify components to use the new data fetching methods:

```typescript
// Example component update
export default async function HomePage() {
  const personalInfo = await getPersonalInfo();
  const socialLinks = await getSocialLinks();
  const stats = await getStats();
  
  return (
    // Your component JSX using the fetched data
  );
}
```

### 9. Testing
1. Verify all content models are created in Contentful
2. Confirm all entries are imported correctly
3. Test data fetching in the application
4. Check that all components render correctly with the fetched data

### 10. Deployment Considerations
1. Add Contentful environment variables to your deployment platform
2. Set up preview environments if needed
3. Consider implementing content preview functionality
4. Set up webhooks for content updates if needed

## Additional Resources
- [Contentful Documentation](https://www.contentful.com/developers/docs/)
- [Next.js with Contentful Guide](https://www.contentful.com/nextjs/)
- [Contentful Management API](https://www.contentful.com/developers/docs/references/content-management-api/)

## Localization
The content models and entries are set up to support both English (en-US) and French (fr-CA) locales. When fetching content, you can specify the locale to retrieve the appropriate language version.

Example:
```typescript
async function getLocalizedPersonalInfo(locale: string) {
  const response = await client.getEntries({
    content_type: 'personalInformation',
    limit: 1,
    locale: locale,
  });
  
  return response.items[0].fields;
}
```

Use this approach to fetch localized content for all your content types.
