"""ChatBI — 零售库存分析 Dashboard (Streamlit)"""
import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import matplotlib
matplotlib.use('Agg')
import json, os

st.set_page_config(page_title="ChatBI - 库存分析", page_icon="📊", layout="wide")

@st.cache_data
def load_data():
    df = pd.read_csv('data/raw/retail_store_inventory.csv', parse_dates=['Date'])
    return df

@st.cache_data
def load_json(path):
    with open(path) as f:
        return json.load(f)

@st.cache_data
def make_weekly(data):
    """Create weekly aggregated data using pd.Grouper — avoids DatetimeIndex issues."""
    df_w = data.copy()
    df_w['Week'] = df_w['Date'].dt.to_period('W').apply(lambda r: r.start_time)
    return df_w.groupby('Week')['Units Sold'].sum()

df = load_data()
eda = load_json('results/tables/eda_summary.json')
forecast = load_json('results/tables/forecast_summary.json')
abc_xyz = load_json('results/tables/abc_xyz_summary.json')
inventory = load_json('results/tables/inventory_summary.json')
promo = load_json('results/tables/promo_summary.json')
pricing = load_json('results/tables/pricing_summary.json')

# ===== SIDEBAR =====
st.sidebar.title("🔍 筛选器")
categories = ['全部'] + sorted(df['Category'].unique().tolist())
selected_cat = st.sidebar.selectbox("品类", categories)
regions = ['全部'] + sorted(df['Region'].unique().tolist())
selected_region = st.sidebar.selectbox("区域", regions)
products = ['全部'] + sorted(df['Product ID'].unique().tolist())
selected_product = st.sidebar.selectbox("产品", products)

filtered = df.copy()
if selected_cat != '全部':
    filtered = filtered[filtered['Category'] == selected_cat]
if selected_region != '全部':
    filtered = filtered[filtered['Region'] == selected_region]
if selected_product != '全部':
    filtered = filtered[filtered['Product ID'] == selected_product]

# ===== HEADER =====
st.title("📊 ChatBI — 零售库存分析 Dashboard")
st.caption(f"数据范围：{eda['date_range']} | {eda['num_stores']} 门店 × {eda['num_products']} 产品 | {eda['total_rows']:,} 条记录")

# ===== KPI ROW =====
col1, col2, col3, col4, col5 = st.columns(5)
col1.metric("📦 日均销量", f"{filtered['Units Sold'].mean():.0f}")
col2.metric("📊 预测准确度 (WMAPE)", f"{forecast['global_baseline_wmape']}%",
            delta=f"{'✅ 优秀' if forecast['global_baseline_wmape'] < 15 else '⚠️ 一般'}")
col3.metric("🏪 服务水平", f"{inventory['summary']['avg_actual_sl']*100:.1f}%",
            delta=f"{inventory['summary']['sl_compliant']} 达标")
col4.metric("💰 平均售价", f"${filtered['Price'].mean():.2f}",
            delta=f"vs 竞品 ${filtered['Competitor Pricing'].mean():.2f}")
col5.metric("📈 促销提升", f"{promo['overall_lift_pct']:.1f}%",
            delta="无显著效果" if abs(promo['overall_lift_pct']) < 1 else None)

st.divider()

# ===== ROW 1 =====
col_left, col_right = st.columns([2, 1])

with col_left:
    st.subheader("📈 周销售趋势")
    fig, ax = plt.subplots(figsize=(10, 4))
    weekly = make_weekly(filtered)
    ax.fill_between(weekly.index, weekly.values, alpha=0.3, color='steelblue')
    ax.plot(weekly.index, weekly.values, color='steelblue', linewidth=1.5)
    ax.set_ylabel('Units Sold')
    st.pyplot(fig)
    plt.close()

with col_right:
    st.subheader("📊 品类销售占比")
    cat_sales = filtered.groupby('Category')['Units Sold'].sum().sort_values()
    fig, ax = plt.subplots(figsize=(5, 4))
    colors = ['#2e86c1','#e67e22','#27ae60','#8e44ad','#c0392b']
    ax.barh(cat_sales.index, cat_sales.values, color=colors[:len(cat_sales)])
    ax.set_xlabel('Total Units')
    st.pyplot(fig)
    plt.close()

# ===== ROW 2 =====
col_left, col_right = st.columns(2)

with col_left:
    st.subheader("🎯 ABC × XYZ 策略矩阵")
    fig, ax = plt.subplots(figsize=(5, 4))
    cross_df = pd.DataFrame(abc_xyz['matrix']).fillna(0)
    im = ax.imshow(cross_df.values, cmap='YlOrRd', aspect='auto', vmin=0, vmax=15)
    for i in range(len(cross_df)):
        for j in range(len(cross_df.columns)):
            v = cross_df.iloc[i, j]
            ax.text(j, i, f'{int(v)}', ha='center', va='center', fontsize=14, fontweight='bold',
                    color='white' if v > 3 else 'black')
    ax.set_xticks(range(3)); ax.set_yticks(range(3))
    ax.set_xticklabels(['X (CV<0.5)','Y (CV 0.5-1)','Z (CV>1)'])
    ax.set_yticklabels(['A (Top 80%)','B (80-95%)','C (Bottom 5%)'])
    ax.set_title('Product Count per Cell', fontweight='bold')
    st.pyplot(fig)
    plt.close()

with col_right:
    st.subheader("🏥 库存健康度")
    inv_prods = inventory['products']
    sl_vals = [p['service_level_actual']*100 for p in inv_prods]
    fig, ax = plt.subplots(figsize=(5, 4))
    bar_colors = ['#27ae60' if sl >= 95 else '#f39c12' if sl >= 90 else '#e74c3c' for sl in sl_vals]
    ax.bar(range(len(sl_vals)), sl_vals, color=bar_colors, edgecolor='white')
    ax.axhline(y=95, color='green', linestyle='--', alpha=0.5, label='95% Target')
    ax.axhline(y=90, color='orange', linestyle='--', alpha=0.5, label='90% Minimum')
    ax.set_xlabel('Product Index'); ax.set_ylabel('Service Level (%)'); ax.legend(fontsize=8)
    ax.set_ylim(0, 105)
    st.pyplot(fig)
    plt.close()

# ===== ROW 3 =====
col_left, col_right = st.columns(2)

with col_left:
    st.subheader("🏷️ 促销提升（按品类）")
    cats = [c['category'] for c in promo['category_lifts']]
    lifts = [c['lift_pct'] for c in promo['category_lifts']]
    sigs = [c['significant'] for c in promo['category_lifts']]
    fig, ax = plt.subplots(figsize=(5, 4))
    bar_colors = ['#27ae60' if s else '#95a5a6' for s in sigs]
    ax.bar(cats, lifts, color=bar_colors, edgecolor='white')
    ax.axhline(y=0, color='black', linewidth=0.5)
    ax.set_ylabel('Promotional Lift (%)'); ax.tick_params(axis='x', rotation=45)
    st.pyplot(fig)
    plt.close()

with col_right:
    st.subheader("💲 价格弹性（按品类）")
    elasts = [e['elasticity'] for e in pricing['elasticity_by_category']]
    fig, ax = plt.subplots(figsize=(5, 4))
    bar_colors = ['#e74c3c' if e < -0.01 else '#3498db' if e > 0.01 else '#95a5a6' for e in elasts]
    ax.bar(cats, elasts, color=bar_colors, edgecolor='white')
    ax.axhline(y=0, color='black', linewidth=0.5)
    ax.set_ylabel('Price Elasticity'); ax.tick_params(axis='x', rotation=45)
    st.pyplot(fig)
    plt.close()

# ===== ROW 4: Data Table =====
st.divider()
st.subheader("📋 库存策略明细表")
col_map = {
    'product_id': '产品ID', 'abc': 'ABC', 'xyz': 'XYZ',
    'safety_stock': '安全库存', 'rop': '再订货点', 'eoq': 'EOQ',
    'service_level_target': '目标SL', 'service_level_actual': '实际SL',
    'weeks_of_supply_actual': '库存周数'
}
cols = ['product_id','abc','xyz','safety_stock','rop','eoq','service_level_target','service_level_actual','weeks_of_supply_actual']
display_df = pd.DataFrame(inventory['products'])[cols].rename(columns=col_map)
st.dataframe(display_df, use_container_width=True, hide_index=True)

st.divider()
st.caption("ChatBI — 基于 Harness Engineering 六层架构 | 数据来源: Kaggle Retail Store Inventory Forecasting | 2026-06-28")
