import AiGenerator from './components/AiGenerator'

export default {
  name: 'outfit',
  title: 'Outfit / Lookbook',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Judul Outfit (Contoh: Minimalist Denim)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Deskripsi / Cerita Outfit',
      type: 'text',
      description: 'Ceritakan detail gaya, bahan, atau inspirasi di balik look ini.',
      components: {
        input: AiGenerator, // Integrasi tombol AI
      },
    },
    {
      name: 'dominantColor',
      title: 'Dominant Color HEX',
      type: 'string',
      description:
        'Diisi otomatis oleh AI (contoh: #4A5335). Digunakan untuk fitur pencarian spektrum warna.',
      readOnly: true, // Opsional: Mencegah perubahan manual agar data konsisten
    },
    {
      name: 'image',
      title: 'Foto Utama',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },

    // --- FITUR BARU: INTERACTIVE HOTSPOTS ---
    {
      name: 'hotspots',
      title: 'Interactive Hotspots (Titik Klik)',
      description:
        'Klik pada gambar di atas untuk menandai pakaian (misal: area celana, jaket, dll).',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              type: 'string',
              title: 'Nama Item (Contoh: Baggy Jeans)',
            },
            {
              name: 'searchQuery',
              type: 'string',
              title: 'Keyword Pencarian (Contoh: baggy jeans)',
              description:
                'Kata kunci ini yang akan memicu pencarian saat titik diklik di website.',
            },
          ],
        },
      ],
      options: {
        imageHotspot: {
          imagePath: 'image',
          descriptionPath: 'label',
        },
      },
    },
    // ----------------------------------------

    {
      name: 'category',
      title: 'Kategori (Man / Woman)',
      type: 'string',
      options: {
        list: [
          {title: 'Man', value: 'Man'},
          {title: 'Woman', value: 'Woman'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tags',
      title: 'Tags / Style (Ketik lalu Enter. Contoh: flannel, jacket)',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags',
      },
    },
  ],
}
