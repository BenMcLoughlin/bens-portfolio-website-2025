import { createClient } from 'contentful-management';
import fs from 'fs';

const client = createClient({
    accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!
});

(async () => {
    try {
        const modelPath = process.argv[2];
        if (!modelPath) {
            throw new Error('Please provide a path to the content model JSON file');
        }

        const contentTypeData = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
        const contentTypeId = contentTypeData.id;

        const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!);
        const environment = await space.getEnvironment('master');

        const existing = await environment.getContentType(contentTypeId);

        // Update fields, name, description, displayField
        existing.name = contentTypeData.name;
        existing.description = contentTypeData.description;
        existing.displayField = contentTypeData.displayField;
        existing.fields = contentTypeData.fields;

        const updated = await existing.update();
        await updated.publish();

        console.log(`✅ Updated and published content type: ${contentTypeData.name} (id: ${contentTypeId})`);
        console.log('✨ Content model updated successfully!');
    } catch (error) {
        console.error('Failed to update content model:', error);
        process.exit(1);
    }
})();
