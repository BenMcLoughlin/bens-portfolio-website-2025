import { createClient } from "contentful-management"
import fs from "fs"
import path from "path"
import mime from "mime-types"

const client = createClient({
  accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!,
})

interface AssetMapping {
  id: string
  file: string
  title: {
    "en-US": string
    "fr-CA": string
  }
  description?: {
    "en-US": string
    "fr-CA": string
  }
}

const assetMappings: AssetMapping[] = [
  {
    id: "avatar-image-asset-id",
    file: "public/images/face-1.jpg",
    title: {
      "en-US": "Avatar Image",
      "fr-CA": "Image de profil",
    },
  },
  {
    id: "banner-image-asset-id",
    file: "public/images/face-2.png",
    title: {
      "en-US": "Banner Image",
      "fr-CA": "Image de bannière",
    },
  },
  {
    id: "cv-asset-id",
    file: "public/files/cv.txt",
    title: {
      "en-US": "CV Document",
      "fr-CA": "Document CV",
    },
  },
]

async function uploadAsset(space: any, environment: any, mapping: AssetMapping) {
  try {
    const filePath = path.join(process.cwd(), mapping.file)
    const fileName = path.basename(filePath)
    const mimeType = mime.lookup(filePath) || "application/octet-stream"

    const asset = await environment.createAssetFromFiles({
      fields: {
        title: mapping.title,
        description: mapping.description,
        file: {
          "en-US": {
            contentType: mimeType,
            fileName: fileName,
            file: fs.readFileSync(filePath),
          },
        },
      },
    })

    const publishedAsset = await asset.publish()
    console.log(`✅ Uploaded and published asset: ${mapping.id} (${fileName})`)
    return publishedAsset
  } catch (error) {
    console.error(`❌ Failed to upload asset: ${mapping.id}`, error)
    throw error
  }
}

;(async () => {
  try {
    const space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!)
    const environment = await space.getEnvironment("master")

    for (const mapping of assetMappings) {
      await uploadAsset(space, environment, mapping)
    }

    console.log("✨ All assets uploaded successfully!")
  } catch (error) {
    console.error("Failed to upload assets:", error)
    process.exit(1)
  }
})()
