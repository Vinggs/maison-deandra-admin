import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

// Menggunakan nama export yang benar dari plugin
import {imageHotspotArrayPlugin} from 'sanity-plugin-hotspot-array'

export default defineConfig({
  name: 'default',
  title: 'Maison Deandra Admin',

  projectId: '7z000okv',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    // Gunakan fungsi plugin yang benar di sini
    imageHotspotArrayPlugin(),
  ],

  schema: {
    types: schemaTypes,
  },
})
