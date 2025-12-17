import streamlit as st
import pandas as pd
import random
import time
import itertools
import locale

# Format mata uang Rupiah
def format_rupiah(angka):
    return f"Rp {angka:,.0f}".replace(",", ".")

# ==========================================
# 1. MODUL DATA (INVESTMENT MANAGER)
# ==========================================

def generate_dummy_assets(n):
    """Membuat n aset dummy dengan ROI acak antara -2% s.d 15%"""
    assets = []
    sectors = ['Tech', 'Finance', 'Mining', 'Health', 'Retail']
    for i in range(n):
        assets.append({
            "id": i,
            "name": f"Saham {random.choice(sectors)}-{i+1}",
            "roi": round(random.uniform(-0.02, 0.15), 4) # ROI misal 0.12 (12%)
        })
    return assets

def calculate_portfolio_return(combination, total_investment):
    """Menghitung total value masa depan dari kombinasi aset"""
    k = len(combination)
    allocation_per_asset = total_investment / k
    
    total_final_value = 0
    avg_roi = 0
    
    for asset in combination:
        # Uang tumbuh berdasarkan ROI masing-masing aset
        final_val = allocation_per_asset * (1 + asset['roi'])
        total_final_value += final_val
        avg_roi += asset['roi']
        
    avg_roi = avg_roi / k
    total_profit = total_final_value - total_investment
    
    return total_final_value, total_profit, avg_roi

# ==========================================
# 2. ALGORITMA PENCARIAN (THE ARCHITECT)
# ==========================================

# --- PENDEKATAN ITERATIF ---
def solve_iterative(assets, k, total_investment):
    start_time = time.perf_counter()
    
    best_combo = None
    max_profit = -float('inf')
    combinations_checked = 0
    
    # Itertools menggunakan pendekatan iteratif C-optimized (sangat cepat)
    for combo in itertools.combinations(assets, k):
        combinations_checked += 1
        final_val, profit, _ = calculate_portfolio_return(combo, total_investment)
        
        if profit > max_profit:
            max_profit = profit
            best_combo = combo
            
    end_time = time.perf_counter()
    return best_combo, max_profit, combinations_checked, (end_time - start_time)

# --- PENDEKATAN REKURSIF ---
def solve_recursive(assets, k, total_investment):
    start_time = time.perf_counter()
    global_max = {'profit': -float('inf'), 'combo': None, 'checks': 0}
    
    # Fungsi rekursif di dalam (Closure)
    def search(index, current_combo):
        # Base Case 1: Jika sudah memilih k aset (Kombinasi lengkap)
        if len(current_combo) == k:
            global_max['checks'] += 1
            _, profit, _ = calculate_portfolio_return(current_combo, total_investment)
            
            if profit > global_max['profit']:
                global_max['profit'] = profit
                global_max['combo'] = list(current_combo) # Copy list
            return

        # Base Case 2: Aset habis, tapi belum cukup k (Backtrack)
        if index == len(assets):
            return

        # RECURSIVE STEP:
        # Cabang 1: AMBIL aset ke-[index]
        current_combo.append(assets[index])
        search(index + 1, current_combo)
        current_combo.pop() # Backtracking (hapus lagi setelah selesai explore)
        
        # Cabang 2: JANGAN AMBIL aset ke-[index], lanjut ke aset berikutnya
        search(index + 1, current_combo)

    # Jalankan Rekursi
    try:
        search(0, [])
    except RecursionError:
        return None, 0, 0, 0 # Menandakan Crash

    end_time = time.perf_counter()
    return global_max['combo'], global_max['profit'], global_max['checks'], (end_time - start_time)

# ==========================================
# 3. USER INTERFACE (STREAMLIT)
# ==========================================

st.set_page_config(page_title="Portfolio Optimization Algo", layout="wide")

st.title("📈 Analisis Algoritma: Optimasi Portofolio")
st.markdown("""
Aplikasi ini mensimulasikan peran **Manajer Investasi** yang mencari kombinasi aset terbaik 
menggunakan algoritma **Iteratif vs Rekursif**.
""")

# --- Sidebar Inputs ---
st.sidebar.header("Parameter Investasi")
total_dana = st.sidebar.number_input("Total Dana Investasi (Rp)", value=10000000, step=1000000)

st.sidebar.header("Kompleksitas Data")
level = st.sidebar.radio("Pilih Tingkat Kesulitan:", 
                         ["Pemula (n=15, k=5)", 
                          "Menengah (n=20, k=8)", 
                          "Profesional (n=24, k=10)"])

# Parsing level selection
if "Pemula" in level: n, k = 15, 5
elif "Menengah" in level: n, k = 20, 8
else: n, k = 24, 10  # Dibatasi 24 karena rekursif akan sangat lambat di Python murni

st.sidebar.info(f"Sistem akan mencari kombinasi terbaik dari **{n} aset** yang tersedia untuk mengisi **{k} slot** portofolio.")

# --- Generate Data ---
if 'assets' not in st.session_state or st.sidebar.button("Generate Aset Baru 🎲"):
    st.session_state.assets = generate_dummy_assets(n)
    st.success(f"Berhasil membuat {n} data saham dummy!")

# Tampilkan Data Aset (Expander)
with st.expander("Lihat Daftar Aset Mentah"):
    df_assets = pd.DataFrame(st.session_state.assets)
    df_assets['roi_persen'] = df_assets['roi'].apply(lambda x: f"{x*100:.2f}%")
    st.dataframe(df_assets)

# --- Tombol Eksekusi ---
col1, col2 = st.columns(2)

result_iter = None
result_rec = None

if st.button("🚀 Jalankan Analisis Perbandingan (Start Race)"):
    
    # 1. ITERATIF
    with st.spinner("Menjalankan Algoritma Iteratif..."):
        best_combo_i, profit_i, checks_i, time_i = solve_iterative(st.session_state.assets, k, total_dana)
        result_iter = (best_combo_i, profit_i, checks_i, time_i)
        
    # 2. REKURSIF
    with st.spinner("Menjalankan Algoritma Rekursif (Might be slower)..."):
        # Warning untuk level tinggi
        if n > 22:
            st.warning("Peringatan: Rekursif pada n>22 akan sangat lambat karena percabangan eksponensial.")
        best_combo_r, profit_r, checks_r, time_r = solve_recursive(st.session_state.assets, k, total_dana)
        result_rec = (best_combo_r, profit_r, checks_r, time_r)

    # --- TAMPILKAN HASIL ---
    st.divider()
    
    # Kartu Hasil Iteratif
    c1, c2 = st.columns(2)
    
    with c1:
        st.subheader("🤖 Hasil Iteratif")
        if result_iter:
            st.metric("Waktu Eksekusi", f"{result_iter[3]:.4f} detik")
            st.metric("Kombinasi Dicek", f"{result_iter[2]:,}")
            st.success(f"Profit Maksimal: **{format_rupiah(result_iter[1])}**")
            
            # Tampilkan Detail Aset Terpilih
            st.write("**Portofolio Terbaik (Iteratif):**")
            for asset in result_iter[0]:
                st.caption(f"- {asset['name']} (ROI: {asset['roi']*100:.1f}%)")

    with c2:
        st.subheader("🌳 Hasil Rekursif")
        if result_rec:
            if result_rec[0] is None:
                st.error("CRASH: Stack Overflow / Recursion Limit Exceeded")
            else:
                st.metric("Waktu Eksekusi", f"{result_rec[3]:.4f} detik")
                st.metric("Kombinasi Dicek", f"{result_rec[2]:,}")
                st.success(f"Profit Maksimal: **{format_rupiah(result_rec[1])}**")
                
                # Validasi konsistensi
                if abs(result_iter[1] - result_rec[1]) < 100:
                    st.info("✅ Hasil akurat (Sama dengan Iteratif)")
                else:
                    st.error("❌ Hasil berbeda (Ada bug logika)")
    
    # Analisis Akhir
    st.divider()
    st.subheader("💡 Insight Analisis")
    if result_iter and result_rec and result_rec[0]:
        diff = result_rec[3] / result_iter[3]
        st.write(f"""
        Dalam mencari kombinasi optimal dari {n} aset (Total kemungkinan: {result_iter[2]:,} kombinasi):
        * **Iteratif** menyelesaikan dalam {result_iter[3]:.4f} detik.
        * **Rekursif** menyelesaikan dalam {result_rec[3]:.4f} detik.
        * Pendekatan Rekursif lebih lambat **{diff:.1f}x kali lipat** dibanding iteratif pada kasus ini.
        """)