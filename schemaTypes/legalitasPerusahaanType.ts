import {defineField, defineType} from 'sanity'

export const legalitasPerusahaanType = defineType({
  name: 'legalitasPerusahaan',
  title: 'Legalitas Perusahaan',
  description: 'Kelola informasi publik identitas dan administrasi CV. Bunga Putra Bangsa.',
  type: 'document',
  groups: [
    {name: 'identitas', title: 'Identitas dan Pendirian Perusahaan', default: true},
    {name: 'perpajakan', title: 'Administrasi Perpajakan'},
  ],
  initialValue: {
    namaBadanUsaha: 'CV. BUNGA PUTRA BANGSA',
    bentukBadanUsaha: 'Persekutuan Komanditer (CV)',
    nomorAkta: '04',
    tanggalAkta: '2026-11-23',
    namaNotaris: 'BAIHAQI, S.H., M.Kn.',
    kedudukanNotaris: 'Kabupaten Gresik',
    domisiliPerusahaan: 'Malang, Jawa Timur, Indonesia',
    jenisWajibPajak: 'Badan',
    statusPerpajakan: 'Terdaftar pada Direktorat Jenderal Pajak',
    tanggalTerdaftar: '2026-12-04',
    aktif: true,
  },
  fields: [
    defineField({
      name: 'namaBadanUsaha',
      title: 'Nama Badan Usaha',
      type: 'string',
      group: 'identitas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bentukBadanUsaha',
      title: 'Bentuk Badan Usaha',
      type: 'string',
      group: 'identitas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'nomorAkta',
      title: 'Nomor Akta Pendirian',
      type: 'string',
      group: 'identitas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tanggalAkta',
      title: 'Tanggal Akta Pendirian',
      type: 'date',
      group: 'identitas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'namaNotaris',
      title: 'Nama Notaris',
      type: 'string',
      group: 'identitas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kedudukanNotaris',
      title: 'Kedudukan Notaris',
      type: 'string',
      group: 'identitas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'domisiliPerusahaan',
      title: 'Domisili Perusahaan',
      type: 'string',
      group: 'identitas',
      description: 'Cantumkan domisili umum saja, bukan alamat lengkap.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'jenisWajibPajak',
      title: 'Jenis Wajib Pajak',
      type: 'string',
      group: 'perpajakan',
      options: {
        list: [
          {title: 'Badan', value: 'Badan'},
          {title: 'Orang Pribadi', value: 'Orang Pribadi'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'statusPerpajakan',
      title: 'Status Perpajakan',
      type: 'string',
      group: 'perpajakan',
      options: {
        list: [
          {
            title: 'Terdaftar pada Direktorat Jenderal Pajak',
            value: 'Terdaftar pada Direktorat Jenderal Pajak',
          },
          {title: 'Belum dikonfirmasi', value: 'Belum dikonfirmasi'},
          {title: 'Tidak ditampilkan untuk publik', value: 'Tidak ditampilkan untuk publik'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tanggalTerdaftar',
      title: 'Tanggal Terdaftar',
      type: 'date',
      group: 'perpajakan',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aktif',
      title: 'Tampilkan informasi legalitas di website',
      type: 'boolean',
      initialValue: true,
      description: 'Matikan untuk menyembunyikan seluruh data legalitas di website.',
    }),
  ],
  preview: {
    select: {
      title: 'namaBadanUsaha',
      bentukBadanUsaha: 'bentukBadanUsaha',
      aktif: 'aktif',
    },
    prepare({title, bentukBadanUsaha, aktif}) {
      return {
        title: title || 'Legalitas Perusahaan',
        subtitle: [bentukBadanUsaha, aktif === false ? 'Tidak aktif' : 'Aktif']
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
