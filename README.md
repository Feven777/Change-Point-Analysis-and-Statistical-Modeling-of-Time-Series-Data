# 📊 Change-Point Analysis and Statistical Modeling of Brent Oil Prices

## 📖 Project Overview

This project performs a full end-to-end statistical analysis of Brent crude oil prices (1987–2024), combining:

- Exploratory Data Analysis (EDA)
- Stationarity testing
- Bayesian Change Point Modeling
- Volatility regime detection
- Backend API deployment using Flask
- Frontend visualization using React

The primary objective is to detect structural regime shifts in Brent oil prices using Bayesian methods and deploy the results in a full-stack application.

---

## 🎯 Project Objectives

- Analyze historical Brent oil price behavior
- Test for stationarity using ADF
- Detect structural regime changes using Bayesian inference
- Identify volatility regime shifts
- Deploy results using Flask API
- Visualize insights in a React frontend dashboard

---

## 🧠 Methodology

### ✅ Task 1 — Exploratory Data Analysis

- Visualized historical Brent prices
- Computed daily log returns
- Conducted Augmented Dickey-Fuller (ADF) test
- Identified volatility clustering

**Key Findings:**
- Price series is **non-stationary**
- Log returns are **stationary**
- Strong evidence of volatility clustering

---

### ✅ Task 2 — Bayesian Change Point Modeling

Two models were evaluated:

1. Mean-shift model (inconclusive)
2. Volatility-shift model (statistically significant)

### Final Model (Volatility Change Point)

We modeled monthly log returns as:

r_t ~ Normal(0, σ₁) if t < τ
r_t ~ Normal(0, σ₂) if t ≥ τ


### 📌 Results

- **Detected Change Point:** December 2019  
- **Volatility Before:** 0.092  
- **Volatility After:** 0.189  
- **Increase:** ~104.8%

The detected regime shift aligns with the onset of the **COVID-19 oil market shock**.

---

### 📊 Key Insight

The Brent oil market experienced a statistically significant volatility regime shift in December 2019, where return volatility more than doubled.

---

## 🏗 Project Structure

project_root/
│
├── data/
│ └── raw/brent_oil_prices.csv
│
├── notebooks/
│ ├── 01_eda.ipynb
│ ├── 02_time_series_analysis.ipynb
│ └── 03_bayesian_change_point.ipynb
│
├── backend/
│ ├── app.py
│ ├── model_results.json
│ └── requirements.txt
│
├── frontend/
│ └── React application
│
├── requirements.txt
└── README.md

---

## 🖥 Backend (Flask API)

### Endpoints

| Endpoint | Description |
|----------|------------|
| `/` | API information |
| `/results` | Returns Bayesian model results |
| `/health` | Health check |

### Run Backend

```bash
cd backend
pip install -r requirements.txt
python app.py

Frontend (React Dashboard)

The React application:

Fetches results from Flask API

Displays volatility metrics

Visualizes regime shift using Chart.js

Run Frontend
cd frontend
npm install
npm start


Runs on:

http://localhost:3000

🧪 Technologies Used

Python

PyMC (Bayesian Modeling)

ArviZ

Statsmodels

Flask

React (v19)

Chart.js

Git & GitHub

🚀 Conclusion

This project demonstrates:

Time-series preprocessing

Stationarity testing

Bayesian structural break detection

Volatility regime analysis

Full-stack ML deployment

The Brent oil market entered a high-volatility regime in December 2019, coinciding with the COVID-19 shock, where return volatility increased by more than 100%.