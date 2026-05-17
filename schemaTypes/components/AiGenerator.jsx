import React, {useState, useCallback} from 'react'
import {Stack, Button, TextArea, Box, Text} from '@sanity/ui'
import {set, unset, useFormValue, useClient} from 'sanity'
import {GEMINI_KEY} from '../../geminiKey'

export default function AiGenerator(props) {
  const {onChange, value} = props
  const [isLoading, setIsLoading] = useState(false)

  const documentId = useFormValue(['_id'])
  const imageRef = useFormValue(['image', 'asset', '_ref'])
  const client = useClient({apiVersion: '2023-05-01'})

  const handleGenerate = useCallback(async () => {
    if (!imageRef) {
      alert('Mohon unggah Foto Utama terlebih dahulu sebelum klik tombol ini.')
      return
    }

    setIsLoading(true)
    try {
      console.log('1. Memulai proses otomatisasi penuh...')

      const [_type, id, dimension, extension] = imageRef.split('-')
      const projectId = client.config().projectId
      const dataset = client.config().dataset
      const imageUrl = `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dimension}.${extension}`

      const imageResponse = await fetch(imageUrl)
      const imageBlob = await imageResponse.blob()

      const base64data = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(imageBlob)
        reader.onloadend = () => resolve(reader.result.split(',')[1])
        reader.onerror = (error) => reject(error)
      })

      const API_KEY = GEMINI_KEY

      // PERUBAHAN: Prompt untuk meminta judul, kategori, dan tags
      const prompt = `You are a high-end fashion archivist. Analyze the provided image and generate the following data in a valid JSON format without any markdown formatting or additional text:
      {
        "title": "Create a short, aesthetic, and elegant title for this outfit in French. Make it organic and sophisticated, strictly NO commas, NO punctuation, maximum 3-4 words.",
        "description": "Write a two-sentence fashion editorial description in English. Focus on the aesthetic, silhouette, and material. Ensure the tone is elegant and sophisticated, strictly avoiding rigid or AI-typical phrasing.",
        "dominant_color_hex": "Identify the most dominant color in HEX format (e.g., #8A9A5B).",
        "category": "Determine the category, strictly use either 'Man' or 'Woman'.",
        "tags": ["generate", "10", "to", "15", "highly", "specific", "lowercase", "tags", "combining", "colors", "with", "garment", "types", "materials", "accessories", "and", "the", "overall", "aesthetic", "vibe", "to", "maximize", "database", "searchability"]
      }`

      const geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            contents: [
              {
                parts: [{text: prompt}, {inlineData: {mimeType: 'image/jpeg', data: base64data}}],
              },
            ],
          }),
        },
      )

      if (!geminiResponse.ok) {
        throw new Error(`Gagal ke API Gemini. Status: ${geminiResponse.status}`)
      }

      const data = await geminiResponse.json()
      const textResponse = data.candidates[0].content.parts[0].text

      const cleanedText = textResponse
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim()
      const parsedData = JSON.parse(cleanedText)

      console.log('2. Data lengkap berhasil didapatkan dari AI:', parsedData)

      // Perbarui kolom tempat tombol ini menempel (Description)
      onChange(parsedData.description ? set(parsedData.description) : unset())

      // PERUBAHAN: Melakukan patch massal untuk mengisi semua kolom sekaligus ke pangkalan data Sanity
      const actualId = documentId.replace('drafts.', '')
      await client
        .patch(`drafts.${actualId}`)
        .set({
          title: parsedData.title,
          category: parsedData.category,
          tags: parsedData.tags,
          dominantColor: parsedData.dominant_color_hex,
        })
        .commit()

      console.log('3. Semua kolom berhasil diisi!')
      alert(
        `Berhasil otomatisasi! Judul, Deskripsi, Kategori (${parsedData.category}), Tags, dan Warna telah terisi.`,
      )
    } catch (error) {
      console.error('🔥 ERROR DETECTED:', error)
      alert('Ada masalah saat mengisi kolom otomatis. Cek Console Log untuk detail teknis.')
    } finally {
      setIsLoading(false)
    }
  }, [imageRef, client, documentId, onChange])

  return (
    <Stack space={3}>
      <Box paddingBottom={2}>
        <Button
          mode="ghost"
          tone="primary"
          onClick={handleGenerate}
          loading={isLoading}
          text={
            isLoading ? 'AI Sedang Mengisi Semua Kolom...' : '✨ Isi Semua Kolom Otomatis dengan AI'
          }
        />
        {isLoading && (
          <div style={{marginTop: '8px'}}>
            <Text size={1} muted>
              Menganalisis gambar, mengekstrak warna, dan menulis metadata (3-5 detik)...
            </Text>
          </div>
        )}
      </Box>
      <TextArea
        {...props.elementProps}
        onChange={(e) => onChange(e.currentTarget.value ? set(e.currentTarget.value) : unset())}
        value={value || ''}
        rows={4}
      />
    </Stack>
  )
}
