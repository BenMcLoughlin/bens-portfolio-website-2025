import { createClient } from "contentful-management"
import fs from "fs"

const client = createClient({
  accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!,
})

async function createEntry(environment: any, entry: any) {
  try {
    const createdEntry = await environment.createEntry(entry.content_type_id, {
      fields: entry.fields,
    })
    const publishedEntry = await createdEntry.publish()
    console.log(`✅ Created and published entry: ${entry.content_type_id}`)
    return publishedEntry
  } catch (error) {
    console.error(`❌ Failed to create entry for ${entry.content_type_id}`, error)
    throw error
  }
}

;(async () => {
  try {
    const entriesPath = process.argv[2]
    if (!entriesPath) {
      throw new Error("Please provide a path to the entries JSON file")
    }

    const entries = JSON.parse(fs.readFileSync(entriesPath, "utf-8"))
    const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!)
    const environment = await space.getEnvironment("master")

    for (const entry of entries) {
      await createEntry(environment, entry)
    }

    console.log("✨ All entries uploaded successfully!")
  } catch (error) {
    console.error("Failed to upload entries:", error)
    process.exit(1)
  }
})()
