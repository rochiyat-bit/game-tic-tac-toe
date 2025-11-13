# 🎮 Tic Tac Toe - Permainan Silang Bulat

Game Tic Tac Toe interaktif dengan berbagai ukuran canvas dan fitur modern menggunakan HTML5 Canvas API.

## ✨ Fitur

- 🎯 **Multi Grid Size**: Pilih ukuran canvas 3x3, 4x4, 5x5, atau 6x6
- 🏆 **Win Conditions**: Atur panjang kemenangan (3, 4, 5, atau 6 berturut-turut)
- 🎨 **Canvas API**: Rendering smooth dengan animasi yang halus
- 💾 **LocalStorage**: Menyimpan high scores secara otomatis
- 📱 **Mobile-Friendly**: Dukungan penuh touch events untuk perangkat mobile
- 🎭 **CSS Animations**: Animasi yang indah dan responsif
- 📊 **Score Tracking**: Melacak kemenangan X, O, dan seri
- 🌈 **Modern UI**: Desain gradient yang menarik dengan glassmorphism effect
- ♿ **Accessible**: Mendukung mode high contrast dan reduced motion

## 🎯 Cara Bermain

1. Buka `index.html` di browser
2. Pilih ukuran canvas yang diinginkan (3x3, 4x4, 5x5, atau 6x6)
3. Pilih panjang kemenangan (berapa banyak simbol berturut-turut untuk menang)
4. Klik atau tap pada sel untuk menempatkan simbol X atau O
5. Pemain pertama yang mendapatkan jumlah simbol berturut-turut sesuai pengaturan menang!
6. Score akan otomatis tersimpan di localStorage

## 🛠️ Teknologi

- **HTML5 Canvas**: Untuk rendering game board dan animasi
- **CSS3**: Animations, transitions, dan responsive design
- **Vanilla JavaScript**: Game logic dan interaksi
- **LocalStorage API**: Menyimpan scores dan high scores
- **Touch Events API**: Dukungan mobile devices

## 📱 Responsive Design

Game ini sepenuhnya responsive dan bekerja sempurna di:
- 💻 Desktop (semua ukuran layar)
- 📱 Tablet (portrait & landscape)
- 📱 Mobile phones (portrait & landscape)

## 🎨 Implementasi Teknis

### Canvas API
- Smooth drawing dengan requestAnimationFrame
- Animasi simbol X dan O
- Win line animation dengan progress tracking
- Dynamic scaling based on canvas size

### CSS Animations
- Fade in/out effects
- Slide animations untuk UI elements
- Bounce effect untuk game over messages
- Pulse animation untuk current player indicator
- Glassmorphism dengan backdrop-filter

### LocalStorage
- Persistent score tracking
- High scores dengan timestamp
- Grid size dan win length tracking

### Touch Events
- Dukungan penuh untuk touch devices
- Prevent default untuk menghindari scroll
- Passive event listeners untuk performa optimal

## 🎮 Kontrol

### Desktop
- Klik kiri mouse pada sel untuk menempatkan simbol

### Mobile
- Tap pada sel untuk menempatkan simbol
- Touch-friendly dengan area tap yang besar

## 🏆 High Scores

High scores disimpan otomatis dengan informasi:
- Pemenang (X atau O)
- Tanggal dan waktu
- Ukuran grid yang digunakan
- Panjang kemenangan yang diatur

10 high scores terakhir akan ditampilkan.

## 📋 Fitur Tambahan

- **Reset Game**: Mulai ulang permainan tanpa reset score
- **Clear Scores**: Hapus semua score dan high scores
- **Auto-resize**: Canvas menyesuaikan ukuran layar secara otomatis
- **Accessibility**: Dukungan untuk prefers-reduced-motion dan high contrast mode

## 🚀 Cara Menjalankan

1. Clone atau download repository ini
2. Buka file `index.html` di browser modern (Chrome, Firefox, Safari, Edge)
3. Tidak perlu instalasi atau build process!

## 📝 Lisensi

Lihat file [LICENSE](LICENSE) untuk detail.

## 🎯 Tips Bermain

- Pada grid yang lebih besar (4x4, 5x5, 6x6), strategi menjadi lebih kompleks
- Coba berbagai kombinasi grid size dan win length untuk tantangan yang berbeda
- Perhatikan animasi win line untuk melihat pola kemenangan

## 🔮 Pengembangan Selanjutnya

Beberapa ide untuk pengembangan:
- [ ] AI opponent dengan tingkat kesulitan berbeda
- [ ] Multiplayer online
- [ ] Tema warna yang dapat disesuaikan
- [ ] Sound effects
- [ ] Undo/Redo moves
- [ ] Game replay
- [ ] Tournament mode

---

Dibuat dengan ❤️ menggunakan HTML5 Canvas API & Modern JavaScript
