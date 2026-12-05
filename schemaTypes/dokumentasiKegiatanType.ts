
import { defineField, defineType } from 'sanity'

const MAX_IMAGE_SIZE = 2 * 1024 * 1024 // 2 MB
const MAX_VIDEO_SIZE = 50 * 1024 * 1024 // 50 MB

export const dokumentasiKegiatanType = defineType({
  name: 'dokumentasiKegiatan',
  title: 'Dokumentasi Kegiatan',
  type: 'document',
  fields: [
    defineField({
      name: 'kategori',
      title: 'Kategori Kegiatan',
      type: 'string',
      options: {
        list: [
          { title: 'Pengembangan SDM & Psikologi', value: 'pengembangan-sdm' },
          { title: 'Edukasi & Pembinaan Generasi', value: 'edukasi' },
          { title: 'Kemitraan Instansi & Publik', value: 'kemitraan' },
          { title: 'Pelatihan Vokasi & UMKM', value: 'pelatihan-vokasi' },
          { title: 'Event', value: 'event' },
          { title: 'Outbound', value: 'outbound' },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'namaKegiatan',
      title: 'Nama Kegiatan',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'tanggalKegiatan',
      title: 'Tanggal Kegiatan',
      type: 'date',
      description: 'Tanggal pelaksanaan kegiatan.',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'fotoCover',
      title: 'Foto Cover (Maks. 2 MB)',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) =>
        rule.required().custom(async (image, context) => {
          if (!image?.asset?._ref) return true

          const client = context.getClient({ apiVersion: '2025-01-01' })
          const asset = await client.fetch(
            '*[_id == $id][0]{size}',
            { id: image.asset._ref.replace('image-', 'image-').replace(/-\w+-\w+$/, '') }
          )

          if (asset?.size > MAX_IMAGE_SIZE) {
            return 'Ukuran foto cover maksimal 2 MB.'
          }

          return true
        }),
    }),

    defineField({
      name: 'deskripsi',
      title: 'Deskripsi Singkat',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),

    defineField({
      name: 'galeriFoto',
      title: 'Galeri Foto (Maks. 2 MB per foto)',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          validation: (rule) => rule.custom(() => true),
        },
      ],
    }),

    defineField({
      name: 'galeriVideo',
      title: 'Galeri Video (Maks. 50 MB per video)',
      type: 'array',
      of: [
        {
          type: 'file',
          options: { accept: 'video/*' },
          validation: (rule) => rule.custom(() => true),
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: 'namaKegiatan',
      kategori: 'kategori',
      tanggalKegiatan: 'tanggalKegiatan',
      media: 'fotoCover',
    },
    prepare({ title, kategori, tanggalKegiatan, media }) {
      return {
        title,
        subtitle: [kategori, tanggalKegiatan].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
