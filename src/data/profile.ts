export const profile = {
  name: 'Dede Kurniawan',
  location: { en: 'Palembang, South Sumatra, Indonesia', id: 'Palembang, Sumatera Selatan, Indonesia' },
  tagline: { en: 'Never ending learning', id: 'Terus belajar' },
  education: {
    institution: { en: 'Universitas Sriwijaya (Sriwijaya University)', id: 'Universitas Sriwijaya' },
    degree: { en: "Bachelor's degree in Informatics Engineering", id: 'Sarjana Teknik Informatika' },
    period: '2006–2012',
    focus: { en: 'Software Engineering and Computer Science fundamentals', id: 'Rekayasa Perangkat Lunak dan dasar-dasar Ilmu Komputer' },
  },
  languages: [
    { id: 'indonesian', name: { en: 'Bahasa Indonesia', id: 'Bahasa Indonesia' }, proficiency: { en: 'Native', id: 'Penutur asli' } },
    { id: 'english', name: { en: 'English', id: 'Bahasa Inggris' }, proficiency: { en: 'Professional proficiency', id: 'Kemahiran profesional' } },
  ],
  targetRoles: {
    en: ['Software Engineer', 'Android Developer', 'Application Developer', 'Java Developer'],
    id: ['Software Engineer', 'Android Developer', 'Application Developer', 'Java Developer'],
  },
  workPreference: { en: 'Remote / Work From Anywhere', id: 'Jarak jauh / Work From Anywhere' },
} as const;
