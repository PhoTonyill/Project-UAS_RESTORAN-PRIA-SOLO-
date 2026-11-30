// Data awal dashboard. Menu diambil dari menuData.js milik proyek Anda, jadi
// tampilan situs tidak berubah sampai admin mengubahnya.
//
// Letak file: src/admin/data/initialData.js  ->  menuData.js ada di src/
import { MENU_ITEMS } from '../../menuData.js';

// Harga di menuData.js campuran (42000 dan 'Rp35.000'); di sini dijadikan angka.
const toNumber = (price) => Number(String(price).replace(/\D/g, '')) || 0;

// Kategori awal. Admin bisa menambah, mengubah nama, dan menghapus kategori
// lewat Admin > Kategori; daftar yang berlaku disimpan di localStorage.
export const DEFAULT_CATEGORIES = ['Makanan', 'Minuman', 'Camilan', 'Lauk tambahan'];

export const initialMenus = MENU_ITEMS.map((item) => ({
  ...item,
  price: toNumber(item.price),
  category: item.category || 'Makanan',
  ingredients: item.ingredients || [],
  allergens: item.allergens || '',
}));

const base = import.meta.env.BASE_URL;
export const initialGallery = [
  { id: 'g1', title: 'Suasana Restoran Pria Solo', src: `${base}Gambar/Pria solo (2).jpg` },
  { id: 'g2', title: 'Nasi Liwet Solo', src: `${base}Gambar/Nasi liwet solo.jpeg` },
  { id: 'g3', title: 'Nasi Gudeg Jogja', src: `${base}Gambar/Nasi gudeg jogja.png` },
  { id: 'g4', title: 'Selat Solo', src: `${base}Gambar/Selat solo.jpeg` },
];

// Isi awal sama dengan teks di HomePage (bagian Cerita Kami & Kontak).
export const initialAbout = {
  story:
    'Restoran Pria Solo berdiri sejak tahun 2020, saat sang pendiri kembali ke Solo setelah ' +
    'lama merantau. Restoran ini didirikan oleh Bapak Slamet Wibowo, dengan tujuan menghadirkan ' +
    'cita rasa autentik khas Solo kepada semua orang.\n\n' +
    'Restoran ini dinamakan "Pria Solo" karena seluruh pegawai di restoran ini merupakan orang ' +
    'Solo asli. Maka dari itu, kami sebagai Pria Solo dapat menciptakan cita rasa yang autentik ' +
    'dan khas dengan cita rasa Solo.',
  address:
    'Universitas Tarumanagara Kampus 1\nJl. Letjen S. Parman No. 1\nJakarta Barat, DKI Jakarta 11440',
  instagram: 'restoranpriasolo',
  tiktok: 'restoranpriasolo',
  phone: '',
  email: '',
};
