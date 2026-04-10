import { createClient } from 'contentful-management';

const client = createClient({
    accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!
});

(async () => {
    try {
        const contentTypeId = process.argv[2];
        if (!contentTypeId) {
            throw new Error('Please provide a content type ID to delete (e.g. personalInformation)');
        }

        const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!);
        const environment = await space.getEnvironment('master');

        // Step 1: Find and delete all entries of this content type
        console.log(`🔍 Fetching entries of content type: ${contentTypeId}`);
        const entries = await environment.getEntries({ content_type: contentTypeId, limit: 1000 });

        if (entries.items.length === 0) {
            console.log('  No entries found.');
        } else {
            for (const entry of entries.items) {
                // Unpublish first if published
                if (entry.isPublished()) {
                    await entry.unpublish();
                    console.log(`  ✅ Unpublished entry: ${entry.sys.id}`);
                }
                await entry.delete();
                console.log(`  ✅ Deleted entry: ${entry.sys.id}`);
            }
        }

        // Step 2: Deactivate (unpublish) the content type
        console.log(`\n🔍 Deactivating content type: ${contentTypeId}`);
        const contentType = await environment.getContentType(contentTypeId);
        if (contentType.isPublished()) {
            await contentType.unpublish();
            console.log(`  ✅ Unpublished content type: ${contentTypeId}`);
        }

        // Step 3: Delete the content type
        await contentType.delete();
        console.log(`  ✅ Deleted content type: ${contentTypeId}`);

        console.log(`\n🎉 Done! All entries and content type "${contentTypeId}" have been removed from Contentful.`);
    } catch (error: any) {
        console.error('Failed:', error?.message || error);
        process.exit(1);
    }
})();
