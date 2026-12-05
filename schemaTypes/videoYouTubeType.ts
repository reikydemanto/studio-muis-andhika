import { defineField, defineType } from 'sanity'

export const videoYouTubeType = defineType({
  name: 'videoYouTube',
  title: 'Video YouTube',
  type: 'document',
  orderings: [
    {
      title: 'Tanggal publikasi (terbaru)',
      name: 'tanggalPublikasiDesc',
      by: [{ field: 'tanggalPublikasi', direction: 'desc' }],
    },
  ],
  fields: [
    defineField({
      name: 'judulVideo',
      title: 'Judul Video',
      type: 'string',
    }),
    defineField({
      name: 'urlYouTube',
      title: 'URL YouTube',
      type: 'url',
    }),
    defineField({
      name: 'kategori',
      title: 'Kategori',
      type: 'string',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'deskripsi',
      title: 'Deskripsi',
      type: 'text',
    }),
    defineField({
      name: 'tanggalPublikasi',
      title: 'Tanggal Publikasi',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Video Utama (Featured)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'judulVideo',
      kategori: 'kategori',
      tanggalPublikasi: 'tanggalPublikasi',
      media: 'thumbnail',
    },
    prepare({ title, kategori, tanggalPublikasi, media }) {
      return {
        title,
        subtitle: [kategori, tanggalPublikasi].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
