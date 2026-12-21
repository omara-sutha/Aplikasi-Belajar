📥 **[Download Kiko Matematika v0.1.0 (.apk)](https://github.com/omara-sutha/Aplikasi-Belajar/releases/latest)**  
🌐 **[Buka Versi Web (Langsung di Browser)](https://omara-sutha.github.io/Aplikasi-Belajar/)**

# Kiko Matematika

Aplikasi belajar matematika interaktif berbasis **HTML, CSS, dan JavaScript** yang dikemas menjadi aplikasi native lintas platform (Android & Desktop) menggunakan **Tauri v2**. Dirancang ringan, ramah perangkat mobile, dan dapat berjalan **100% offline** tanpa koneksi internet.

---

## ✨ Isi & Fitur Aplikasi

- **Antarmuka Ramah & Responsif:** Didesain agar nyaman digunakan di layar HP maupun desktop dengan maskot robot **Kiko**.
- **3 Level Pembelajaran:** Materi dan latihan matematika bertingkat yang bisa dipilih langsung dari halaman utama.
- **Berjalan Offline:** Seluruh aset web, data soal, dan tampilan dibundel langsung di dalam aplikasi sehingga tidak memerlukan koneksi internet saat digunakan.
- **Ikon Kustom:** Dilengkapi ikon aplikasi Android & Desktop kustom bergambar robot Kiko (`mipmap-mdpi` hingga `mipmap-xxxhdpi`).

---

## 🛠️ Teknologi & Tools yang Digunakan

### Frontend
- **HTML5, CSS3, & JavaScript** (Vanilla JS)
- **Web Assets:** `index.html`, `manifest.json`, `sw.js`, `css/`, `js/`, dan `data/` yang dibundel ke folder `dist/`.

### Framework & Build Tools
- **Tauri v2** — membungkus aplikasi web menjadi aplikasi Android (`.apk`) dan desktop yang ringan.
- **Rust** — backend dan target kompilasi Android (`aarch64-linux-android`).
- **Java 17 (OpenJDK)** — runtime untuk Gradle dan `apksigner`.
- **Android SDK & NDK** (`v30.0.16248370`) — kompilasi proyek Android native.
- **Keytool & `apksigner`** — pembuatan keystore dan penandatanganan (*signing*) APK rilis.
- **ImageMagick / FFmpeg** — konversi aset gambar logo ke format `.png` sebelum di-generate oleh `cargo tauri icon`.

### Lingkungan Pengembangan
- **OS:** CachyOS (Arch Linux)
- **Editor:** Visual Studio Code

---

## 📁 Struktur Proyek Singkat

```text
Aplikasi-Belajar/
├── dist/                   # Aset web yang siap dibundel Tauri (frontendDist)
├── src-tauri/              # Konfigurasi Rust, Tauri, dan proyek Android
│   ├── icons/              # Ikon hasil generate Tauri CLI
│   └── gen/android/        # Proyek Gradle/Android Studio hasil init Tauri
├── kiko-icon.png           # Sumber ikon utama aplikasi (PNG persegi)
└── README.md
```

---

## 🚀 Cara Menggunakan (Pengguna)

### Android (`.apk`)
1. Unduh file **`Kiko-Matematika-v0.1.0.apk`** ke perangkat Android.
2. Ketuk file `.apk` tersebut untuk memulai instalasi.
3. Jika muncul peringatan *Install unknown apps*, izinkan sementara untuk File Manager/Browser yang digunakan.
4. Setelah terpasang, buka aplikasi **Kiko Matematika** dari layar utama dan pilih level belajar.

---

## 🏗️ Cara Build dari Source Code (Developer)

### 1. Prasyarat
Pastikan sudah terpasang:
- **Rust** & Cargo
- **Tauri CLI v2**
- **Java 17 OpenJDK**
- **Android SDK** (beserta `platform-tools` dan `build-tools`) & **Android NDK**

### 2. Siapkan Environment Variable
```bash
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
export ANDROID_HOME="$HOME/Android/Sdk"
export NDK_HOME="$ANDROID_HOME/ndk/$(ls -1 $ANDROID_HOME/ndk | tail -n 1)"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/cmdline-tools/latest/bin"
```

### 3. Salin Aset Web ke Folder `dist/`
```bash
cp -r index.html manifest.json sw.js css js data dist/
```

### 4. Generate Ikon Aplikasi (Opsional jika ingin mengganti ikon)
```bash
cargo tauri icon kiko-icon.png
```

### 5. Inisialisasi Proyek Android (Cukup sekali)
```bash
cargo tauri android init
```

### 6. Build APK Rilis Android
```bash
cargo tauri android build --apk --target aarch64
```
File APK (*unsigned*) akan dihasilkan di:
```text
src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-unsigned.apk
```

### 7. Buat Keystore & Sign APK
Buat keystore (cukup dilakukan sekali saja, simpan baik-baik file `.jks` dan password-nya):
```bash
keytool -genkey -v -keystore ~/kiko-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias kiko-key
```

Tandatangani APK dengan `apksigner`:
```bash
APKSIGNER=$(find "$ANDROID_HOME/build-tools" -name apksigner | sort -V | tail -n 1)
"$APKSIGNER" sign \
  --ks ~/kiko-release.jks \
  --out ~/Kiko-Matematika-v0.1.0.apk \
  "src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-unsigned.apk"
```
