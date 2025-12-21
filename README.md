# ROI Investment Analysis

**Projek Tugas Besar Mata Kuliah Algoritma & Kompleksitas**

Aplikasi ini bertujuan untuk membandingkan performa algoritma Iteratif dan Rekursif dalam kasus optimasi portofolio investasi. Aplikasi ini menghitung kombinasi aset terbaik untuk mendapatkan ROI maksimal menggunakan pendekatan Brute Force.

## Cara Menjalankan (Quick Start)

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer lokal Anda. Disarankan menggunakan Virtual Environment agar instalasi library tidak mengganggu Python utama di komputer Anda.

1. Buat Virtual Environment

Buka terminal (Command Prompt atau PowerShell di VS Code) di dalam folder proyek ini, lalu jalankan perintah:

```bash 
python -m venv venv
```
# Atau jika menggunakan MacOS/Linux: python3 -m venv venv


2. Aktifkan Environment (Penting!)

Langkah ini wajib dilakukan sebelum menginstall library. Perintahnya berbeda tergantung sistem operasi Anda:

Untuk Pengguna Windows:

venv\Scripts\activate


Untuk Pengguna MacOS / Linux:

source venv/bin/activate


Tanda Berhasil: Jika berhasil, akan muncul tulisan (venv) berwarna hijau di sebelah kiri baris perintah terminal Anda.

3. Install Dependencies

Setelah environment aktif (ada tanda (venv)), install library yang dibutuhkan (Streamlit, Pandas, Matplotlib):

pip install streamlit pandas matplotlib


4. Jalankan Aplikasi

Setelah instalasi selesai, jalankan aplikasi menggunakan perintah Streamlit:

streamlit run main.py


Aplikasi akan otomatis terbuka di browser Anda (biasanya di alamat http://localhost:8501).

📂 Struktur File

main.py: File utama aplikasi (berisi logika algoritma Iteratif, Rekursif, dan UI Streamlit).

venv/: Folder environment (otomatis dibuat, jangan di-edit atau di-upload ke GitHub).

README.md: Dokumentasi proyek ini.

Dibuat untuk memenuhi Tugas Besar Algoritma & Kompleksitas.
