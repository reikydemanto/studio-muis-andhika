import {defineField, defineType, defineArrayMember} from 'sanity'

const noTaxNumber = (value?: string) => {
  if (!value) return true
  return (
    !/(?:\d[\s.-]*){15,16}/.test(value) ||
    'Jangan masukkan nomor NPWP atau rangkaian nomor identitas.'
  )
}

export const legalitasPerusahaanType = defineType({
  name: 'legalitasPerusahaan',
  title: 'Legalitas Perusahaan',
  description: 'Simpan satu dokumen untuk mengelola informasi publik CV. Bunga Putra Bangsa.',
  type: 'document',
  groups: [
    {name: 'identitas', title: 'Identitas Badan Usaha', default: true},
    {name: 'perpajakan', title: 'Administrasi Perpajakan'},
    {name: 'dokumen', title: 'Dokumen Legalitas'},
  ],
  fields: [
    defineField({
      name: 'namaBadanUsaha',
      title: 'Nama Badan Usaha',
      type: 'string',
      group: 'identitas',
      description: 'Masukkan nama sesuai dokumen resmi badan usaha.',
      validation: (rule) => rule.required().custom(noTaxNumber),
    }),
    defineField({
      name: 'bentukBadanUsaha',
      title: 'Bentuk Badan Usaha',
      type: 'string',
      group: 'identitas',
      description: 'Contoh: CV, PT, atau bentuk badan usaha sesuai dokumen resmi.',
      validation: (rule) => rule.custom(noTaxNumber),
    }),
    defineField({
      name: 'alamat',
      title: 'Alamat atau Domisili Usaha',
      type: 'text',
      rows: 3,
      group: 'identitas',
      description:
        'Isi hanya alamat usaha yang memang boleh dipublikasikan. Jangan masukkan alamat rumah/pribadi.',
      validation: (rule) => rule.custom(noTaxNumber),
    }),
    defineField({
      name: 'nomorAkta',
      title: 'Nomor Akta Pendirian (Opsional)',
      type: 'string',
      group: 'identitas',
      validation: (rule) => rule.custom(noTaxNumber),
    }),
    defineField({
      name: 'tanggalAkta',
      title: 'Tanggal Akta Pendirian (Opsional)',
      type: 'date',
      group: 'identitas',
    }),
    defineField({
      name: 'statusPerpajakan',
      title: 'Status Terdaftar sebagai Wajib Pajak',
      type: 'string',
      group: 'perpajakan',
      description:
        'Pilih hanya status yang sudah dikonfirmasi. Nomor NPWP tidak diminta dan tidak boleh dimasukkan.',
      options: {
        list: [
          {title: 'Terdaftar sebagai wajib pajak', value: 'terdaftar'},
          {title: 'Belum dikonfirmasi', value: 'belum-dikonfirmasi'},
          {title: 'Tidak ditampilkan untuk publik', value: 'tidak-dipublikasikan'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'informasiSkt',
      title: 'Informasi Surat Keterangan Terdaftar (SKT)',
      type: 'string',
      group: 'perpajakan',
      description: 'Pilih status informasinya saja. Jangan masukkan nomor surat atau nomor NPWP.',
      options: {
        list: [
          {title: 'Informasi tersedia (nomor surat tidak ditampilkan)', value: 'tersedia'},
          {title: 'Belum dikonfirmasi', value: 'belum-dikonfirmasi'},
          {title: 'Tidak ditampilkan untuk publik', value: 'tidak-dipublikasikan'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'deskripsi',
      title: 'Deskripsi Publik',
      type: 'text',
      rows: 4,
      group: 'identitas',
      description:
        'Ringkasan singkat yang aman untuk website. Jangan masukkan NPWP, alamat pribadi, tanda tangan, atau data sensitif lainnya.',
      validation: (rule) => rule.custom(noTaxNumber),
    }),
    defineField({
      name: 'dokumen',
      title: 'Dokumen Legalitas',
      type: 'array',
      group: 'dokumen',
      description:
        'Jangan unggah dokumen asli atau salinan yang masih memuat NPWP, tanda tangan, alamat pribadi, atau data sensitif. Gunakan salinan tersensor saja.',
      of: [
        defineArrayMember({
          type: 'object',
          title: 'Dokumen Legalitas',
          fields: [
            defineField({
              name: 'namaDokumen',
              title: 'Nama Dokumen',
              type: 'string',
              validation: (rule) => rule.required().custom(noTaxNumber),
            }),
            defineField({
              name: 'keterangan',
              title: 'Keterangan',
              type: 'text',
              rows: 3,
              description: 'Keterangan yang aman untuk publik dan tanpa nomor identitas.',
              validation: (rule) => rule.custom(noTaxNumber),
            }),
            defineField({
              name: 'file',
              title: 'File Dokumen (PDF atau gambar)',
              type: 'file',
              options: {accept: 'application/pdf,image/*'},
              description:
                'Unggah hanya salinan yang sudah disensor dan memang disiapkan untuk publikasi. Jangan unggah dokumen asli.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'jenisDokumen',
              title: 'Jenis Dokumen',
              type: 'string',
              options: {
                list: [
                  {title: 'Akta Pendirian (salinan tersensor)', value: 'akta-tersensor'},
                  {title: 'Surat Keterangan Terdaftar (salinan tersensor)', value: 'skt-tersensor'},
                  {title: 'Dokumen lain yang aman dipublikasikan', value: 'dokumen-lain'},
                ],
                layout: 'dropdown',
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'disetujuiPublikasi',
              title: 'Salinan tersensor dan disetujui untuk publikasi',
              type: 'boolean',
              initialValue: false,
              description:
                'Aktifkan hanya setelah memastikan file adalah salinan tersensor dan telah ditinjau untuk publikasi.',
            }),
            defineField({
              name: 'tampilkanPublik',
              title: 'Tampilkan dokumen di website',
              type: 'boolean',
              initialValue: false,
              description: 'Dokumen tampil hanya jika persetujuan di atas aktif dan file tersedia.',
            }),
          ],
          preview: {
            select: {
              title: 'namaDokumen',
              jenisDokumen: 'jenisDokumen',
              disetujuiPublikasi: 'disetujuiPublikasi',
              tampilkanPublik: 'tampilkanPublik',
              media: 'file.asset',
            },
            prepare({title, jenisDokumen, disetujuiPublikasi, tampilkanPublik, media}) {
              const status =
                tampilkanPublik && disetujuiPublikasi
                  ? 'Disetujui dan ditampilkan'
                  : disetujuiPublikasi
                    ? 'Disetujui, disembunyikan'
                    : 'Belum disetujui'
              return {
                title: title || 'Dokumen tanpa nama',
                subtitle: [jenisDokumen, status].filter(Boolean).join(' · '),
                media,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'aktif',
      title: 'Aktifkan informasi legalitas di website',
      type: 'boolean',
      initialValue: true,
      description: 'Matikan untuk menyembunyikan data badan usaha dan dokumen dari website.',
    }),
  ],
  preview: {
    select: {
      title: 'namaBadanUsaha',
      bentukBadanUsaha: 'bentukBadanUsaha',
      statusPerpajakan: 'statusPerpajakan',
      aktif: 'aktif',
    },
    prepare({title, bentukBadanUsaha, statusPerpajakan, aktif}) {
      return {
        title: title || 'Legalitas Perusahaan',
        subtitle: [
          bentukBadanUsaha,
          statusPerpajakan === 'terdaftar' ? 'Status pajak dikonfirmasi' : null,
          aktif === true ? 'Aktif' : aktif === false ? 'Tidak aktif' : 'Belum diaktifkan',
        ]
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
