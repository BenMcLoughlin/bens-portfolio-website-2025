import { createClient } from 'contentful-management';

const client = createClient({
    accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!
});

(async () => {
    try {
        const entryId = process.argv[2];
        if (!entryId) {
            throw new Error('Please provide an entry ID to delete');
        }

        const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!);
        const environment = await space.getEnvironment('master');

        const entry = await environment.getEntry(entryId);
        await entry.delete();

        console.log(`✅ Deleted entry: ${entryId}`);
    } catch (error: any) {
        if (error?.status === 404) {
            console.log('Entry not found (already deleted?)');
        } else {
            console.error('Failed to delete entry:', error);
            process.exit(1);
        }
    }
})();
