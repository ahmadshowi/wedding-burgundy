// Salinan ini sengaja TIDAK tersambung ke Supabase (database undangan aslinya dipakai di tempat lain).
// Selama supabaseUrl & supabaseAnonKey kosong, undangan berjalan dalam mode pratinjau:
// tidak ada yang dibaca atau ditulis ke database mana pun.
// demo: true menampilkan ucapan & RSVP contoh (dummy) supaya buku tamu tidak kosong.
// Kalau nanti punya project Supabase sendiri: isi URL & publishable key dari Project Settings → API, lalu set demo: false.
window.WEDDING_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  eventISO: '2026-12-26T09:00:00+07:00',
  demo: true
};
