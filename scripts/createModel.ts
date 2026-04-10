import { createClient } from 'contentful-management';
import fs from 'fs';

const client = createClient({
    accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!
});

async function createContentType(space: any, environment: any, contentTypeData: any) {
    try {
        // Use explicit `id` field from the JSON if present, otherwise fall back to camelCase name
        const contentTypeId =
            contentTypeData.id ||
            contentTypeData.name
                .replace(/(?:^\w|[A-Z]|\b\w)/g, (w: string, i: number) => (i === 0 ? w.toLowerCase() : w.toUpperCase()))
                .replace(/\s+/g, '');
        const { id: _id, ...contentTypePayload } = contentTypeData;
        const contentType = await environment.createContentTypeWithId(contentTypeId, contentTypePayload);
        const publishedContentType = await contentType.publish();
        console.log(`✅ Created and published content type: ${publishedContentType.name} (id: ${contentTypeId})`);
        return publishedContentType;
    } catch (error: any) {
        if (error?.name === 'VersionMismatch' || error?.status === 409) {
            console.warn(`⚠️  Content type already exists, skipping: ${contentTypeData.name}`);
            return null;
        }
        console.error(`❌ Failed to create content type: ${contentTypeData.name}`, error);
        throw error;
    }
}

(async () => {
    try {
        const modelPath = process.argv[2];
        if (!modelPath) {
            throw new Error('Please provide a path to the content model JSON file');
        }

        const contentTypeData = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
        const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!);
        const environment = await space.getEnvironment('master');

        await createContentType(space, environment, contentTypeData);

        console.log('✨ Content model created successfully!');
    } catch (error) {
        console.error('Failed to create content model:', error);
        process.exit(1);
    }
})();
