import streamlit as st
import pandas as pd
import random
import time
import itertools
import locale

def format_rupiah(angka):
    """Format angka ke mata uang Rupiah"""
    return f"Rp {angka:,.0f}".replace(",", ".")



def generate_dummy_assets(n):
    """Generate n aset dengan ROI acak -2% hingga 15%"""
    assets = []
    sectors = ['Tech', 'Finance', 'Mining', 'Health', 'Retail']
    for i in range(n):
        assets.append({
            "id": i,
            "name": f"Saham {random.choice(sectors)}-{i+1}",
            "roi": round(random.uniform(-0.02, 0.15), 4)
        })
    return assets

def calculate_portfolio_return(combination, total_investment):
    """Hitung total return dari kombinasi aset berdasarkan ROI masing-masing"""
    k = len(combination)
    allocation_per_asset = total_investment / k
    
    total_final_value = 0
    avg_roi = 0
    
    for asset in combination:
        final_val = allocation_per_asset * (1 + asset['roi'])
        total_final_value += final_val
        avg_roi += asset['roi']
        
    avg_roi = avg_roi / k
    total_profit = total_final_value - total_investment
    
    return total_final_value, total_profit, avg_roi



def solve_iterative(assets, k, total_investment):
    """Cari portofolio optimal menggunakan itertools.combinations (Iteratif)"""
    start_time = time.perf_counter()
    
    best_combo = None
    max_profit = -float('inf')
    combinations_checked = 0
    
    for combo in itertools.combinations(assets, k):
        combinations_checked += 1
        final_val, profit, _ = calculate_portfolio_return(combo, total_investment)
        
        if profit > max_profit:
            max_profit = profit
            best_combo = combo
            
    end_time = time.perf_counter()
    return best_combo, max_profit, combinations_checked, (end_time - start_time)

def solve_recursive(assets, k, total_investment):
    """Cari portofolio optimal menggunakan rekursi dengan backtracking"""
    start_time = time.perf_counter()
    global_max = {'profit': -float('inf'), 'combo': None, 'checks': 0}
    
    def search(index, current_combo):
        """Rekursi: Jelajahi semua kombinasi k aset"""
        # Base: Kombinasi lengkap (k aset terpilih)
        if len(current_combo) == k:
            global_max['checks'] += 1
            _, profit, _ = calculate_portfolio_return(current_combo, total_investment)
            
            if profit > global_max['profit']:
                global_max['profit'] = profit
                global_max['combo'] = list(current_combo)
            return

        # Base: Aset habis tapi belum cukup k
        if index == len(assets):
            return

        # Recursive: Coba ambil atau skip aset ke-[index]
        current_combo.append(assets[index])
        search(index + 1, current_combo)
        current_combo.pop()
        
        search(index + 1, current_combo)

    try:
        search(0, [])
    except RecursionError:
        return None, 0, 0, 0

    end_time = time.perf_counter()
    return global_max['combo'], global_max['profit'], global_max['checks'], (end_time - start_time)

# ========== USER INTERFACE (STREAMLIT) ==========

st.set_page_config(page_title="Portfolio Optimization Algo", layout="wide")

st.title("Analisis Algoritma: Optimasi Portofolio")
st.markdown("""
Aplikasi ini mensimulasikan peran **Manajer Investasi** yang mencari kombinasi aset terbaik 
menggunakan algoritma **Iteratif vs Rekursif**.
""")

st.sidebar.header("Parameter Investasi")
total_dana = st.sidebar.number_input("Total Dana Investasi (Rp)", value=10000000, step=1000000)

st.sidebar.header("Kompleksitas Data")
level = st.sidebar.radio("Pilih Tingkat Kesulitan:", 
                         ["Pemula (n=15, k=5)", 
                          "Menengah (n=20, k=8)", 
                          "Profesional (n=24, k=10)"])

# Parse level selection
if "Pemula" in level: n, k = 15, 5
elif "Menengah" in level: n, k = 20, 8
else: n, k = 24, 10

st.sidebar.info(f"Sistem akan mencari kombinasi terbaik dari **{n} aset** yang tersedia untuk mengisi **{k} slot** portofolio.")

# Auto-generate aset saat level berubah
if 'assets' not in st.session_state:
    st.session_state.assets = generate_dummy_assets(n)
    st.session_state.last_n = n
    st.success(f"Berhasil membuat {n} data saham dummy!")
elif st.session_state.last_n != n:
    st.session_state.assets = generate_dummy_assets(n)
    st.session_state.last_n = n
    st.success(f"Berhasil membuat {n} data saham dummy!")

if st.sidebar.button("Generate Aset Baru"):
    st.session_state.assets = generate_dummy_assets(n)
    st.success(f"Berhasil membuat {n} data saham dummy baru!")

# Tampilkan daftar aset
with st.expander("Lihat Daftar Aset Mentah"):
    df_assets = pd.DataFrame(st.session_state.assets)
    df_assets['roi_persen'] = df_assets['roi'].apply(lambda x: f"{x*100:.2f}%")
    st.dataframe(df_assets)

# Eksekusi analisis
result_iter = None
result_rec = None

if st.button("Jalankan Analisis Perbandingan (Start Race)"):
    
    with st.spinner("Menjalankan Algoritma Iteratif..."):
        best_combo_i, profit_i, checks_i, time_i = solve_iterative(st.session_state.assets, k, total_dana)
        result_iter = (best_combo_i, profit_i, checks_i, time_i)
        
    with st.spinner("Menjalankan Algoritma Rekursif..."):
        if n >= 24:
            st.warning("⚠️ Rekursif pada n≥24 akan SANGAT LAMBAT!")
        best_combo_r, profit_r, checks_r, time_r = solve_recursive(st.session_state.assets, k, total_dana)
        result_rec = (best_combo_r, profit_r, checks_r, time_r)

    st.divider()
    
    # Hasil Iteratif
    c1, c2 = st.columns(2)
    
    with c1:
        st.subheader("Hasil Iteratif")
        if result_iter:
            st.metric("Waktu Eksekusi", f"{result_iter[3]:.4f} detik")
            st.metric("Kombinasi Dicek", f"{result_iter[2]:,}")
            st.success(f"Profit Maksimal: **{format_rupiah(result_iter[1])}**")
            
            st.write("**Portofolio Terbaik (Iteratif):**")
            for asset in result_iter[0]:
                st.caption(f"- {asset['name']} (ROI: {asset['roi']*100:.1f}%)")

    with c2:
        st.subheader("Hasil Rekursif")
        if result_rec:
            if result_rec[0] is None:
                st.error("CRASH: Stack Overflow / Recursion Limit Exceeded")
            else:
                st.metric("Waktu Eksekusi", f"{result_rec[3]:.4f} detik")
                st.metric("Kombinasi Dicek", f"{result_rec[2]:,}")
                st.success(f"Profit Maksimal: **{format_rupiah(result_rec[1])}**")
                
                if abs(result_iter[1] - result_rec[1]) < 100:
                    st.info("✅ Hasil akurat (Sama dengan Iteratif)")
                else:
                    st.error("❌ Hasil berbeda (Ada bug logika)")
    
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
