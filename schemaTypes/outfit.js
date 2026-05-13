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
    // INI YANG BARU: Kolom untuk deskripsi/cerita outfit
    {
      name: 'description',
      title: 'Deskripsi / Cerita Outfit',
      type: 'text', // Menggunakan 'text' agar kotaknya besar dan bisa di-enter (paragraf)
      description: 'Ceritakan detail gaya, bahan, atau inspirasi di balik look ini.',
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
