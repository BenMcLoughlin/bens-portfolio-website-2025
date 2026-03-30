import { createClient } from "contentful-management"
import fs from "fs"

const client = createClient({
  accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!,
})

async function createContentType(space: any, environment: any, contentTypeData: any) {
  try {
    const contentType = await environment.createContentTypeWithId(contentTypeData.name.toLowerCase().replace(/\s+/g, "-"), contentTypeData)
    const publishedContentType = await contentType.publish()
    console.log(`✅ Created and published content type: ${publishedContentType.name}`)
    return publishedContentType
  } catch (error) {
    console.error(`❌ Failed to create content type: ${contentTypeData.name}`, error)
    throw error
  }
}

;(async () => {
  try {
    const modelPath = process.argv[2]
    if (!modelPath) {
      throw new Error("Please provide a path to the content model JSON file")
    }

    const contentTypeData = JSON.parse(fs.readFileSync(modelPath, "utf-8"))
    const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!)
    const environment = await space.getEnvironment("master")

    await createContentType(space, environment, contentTypeData)

    console.log("✨ Content model created successfully!")
  } catch (error) {
    console.error("Failed to create content model:", error)
    process.exit(1)
  }
})()
