# 🎨 Factory Dashboard UI

A React-based frontend application for visualizing factory production data with real-time analytics and interactive charts.

---

## 🚀 Features

- 📊 Interactive dashboard with production insights  
- 📈 Line chart for production trends  
- 📊 Bar charts for machine-wise and shift-wise production  
- 🔄 Dynamic chart switching (Production / Machine / Shift)  
- ✏ Inline editing of production records  
- ➕ Add new production data with validation  
- ❌ Delete production records  
- ⚡ Optimized data rendering using memoization  

---

## 🛠️ Tech Stack

- React.js  
- JavaScript (ES6+)  
- Recharts (Data Visualization)  
- HTML + CSS  

---

## 📊 Dashboard Components

### 🔹 Production Trend
- Line chart showing production over time  

### 🔹 Shift-wise Production
- Bar chart comparing DAY vs NIGHT production  

### 🔹 Machine-wise Production
- Bar chart showing production per machine  

---

## ⚡ Performance Optimization

- Used `useMemo` to avoid unnecessary recalculations  
- Prevented repeated data processing during re-renders  
- Improved dashboard responsiveness for large datasets  

---

## 📂 Project Structure

```text
src/
├── App.jsx
├── index.js
├── styles/
└── components/
```
## ▶️ Getting Started

### 1. Install dependencies

```bash
npm install
```

```bash
npm start
```
