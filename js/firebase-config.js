// Ganti konfigurasi di bawah ini dengan kredensial Firebase Firestore proyek Anda.
// Jika kosong, aplikasi otomatis berjalan dalam mode fallback lokal (localStorage).
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}
