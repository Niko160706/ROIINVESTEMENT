# ROI Investment Analysis

**Projek Tugas Besar Mata Kuliah Algoritma & Kompleksitas**

Aplikasi ini bertujuan untuk membandingkan performa algoritma Iteratif dan Rekursif dalam kasus optimasi portofolio investasi. Aplikasi ini menghitung kombinasi aset terbaik untuk mendapatkan ROI maksimal menggunakan pendekatan Brute Force.

## Cara Menjalankan (Quick Start)

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di laptop atau komputer. Disarankan menggunakan Virtual Environment agar instalasi library tidak mengganggu Python utama di laptop kita.

**1. Buat Virtual Environment**

Buka terminal (Command Prompt atau PowerShell di VS Code) di dalam folder proyek ini, lalu jalankan perintah:

```bash 
python -m venv venv
```
Atau jika menggunakan MacOS/Linux: 

```bash
python3 -m venv venv
```

**2. Aktifkan Environment**

Langkah ini wajib dilakukan sebelum menginstall library. Perintahnya berbeda tergantung sistem operasi yg di pakai:

Untuk Pengguna Windows:

```bash
venv\Scripts\activate
```

Untuk Pengguna MacOS / Linux:

```bash
source venv/bin/activate
```

kalau berhasil, bakal muncul tulisan (venv) berwarna hijau di sebelah kiri baris perintah terminal.

**3. Install Dependencies**

Setelah environment aktif (ada tanda (venv)), install library yang dibutuhkan (Streamlit, Pandas, Matplotlib):

```bash
pip install streamlit pandas matplotlib
```

**4. Jalankan Aplikasi**

Setelah instalasi selesai, jalankan aplikasi menggunakan perintah Streamlit:

```bash
streamlit run main.py
```

Aplikasi akan otomatis terbuka di browser kita (biasanya di alamat http://localhost:8501).

