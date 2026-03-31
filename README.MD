# 🚀 VoucherExchange Performance Testing (k6)

This project is a structured performance testing framework using **k6**, designed to simulate both **API-level load** and **real user behavior flows**.

---

## 📁 Project Structure

```
VoucherExchange/
├── config/          # Environment, auth, and performance configs
├── data/            # Test data (CSV, payloads)
├── reports/         # Generated test reports (JSON / HTML)
├── run/             # PowerShell scripts to execute tests
├── scripts/
│   ├── smoke/       # Single-endpoint performance tests (SLA)
│   └── flows/       # User behavior simulations
├── utils/
│   ├── api/         # Reusable API request functions
│   └── summary.js   # Report generation logic
└── README.md
```

---

## 🎯 Test Types

### 1. 🔹 Smoke Tests (`scripts/smoke/`)

* Test **individual APIs**
* Used for **SLA validation**
* Example:

  * `myVoucher.js`
  * `getListVouchers.js`

👉 Purpose:

* Validate TPS requirements
* Measure latency & error rate per endpoint

---

### 2. 🔹 Flow Tests (`scripts/flows/`)

* Simulate **real user journeys**
* Chain multiple API calls
* Include think time (`sleep()`)

👉 Examples:

* `voucherBrowseFlow.js`
* `purchaseFlow.js`
* `endToEndFlow.js`

👉 Purpose:

* Realistic system behavior under load
* Business-level performance

---

### 3. 🔹 API Layer (`utils/api/`)

* Contains reusable request logic
* Used by both smoke & flow tests

👉 Example:

```javascript
export function getBannersStep() {
  return http.get(...);
}
```

---

## ⚙️ Configuration

### 📄 `config/env.js`

Stores:

* `BASE_URL`
* API endpoints

---

### 📄 `config/options.js`

Defines performance profiles:

```javascript
LIST_API   → 50 TPS
ACTION_API → 20 TPS
```

Includes:

* `constant-arrival-rate`
* thresholds (latency, error rate)

---

### 📄 `config/auth.js`

* Handles token injection
* Supports CSV-based tokens

---

## 🔑 Test Data

### 📄 `data/tokens.csv`

```csv
token
abc123
def456
```

Each VU uses a token dynamically.

---

## ▶️ Running Tests

### Using PowerShell runner:

```powershell
.\run\run.ps1 -Script .\scripts\smoke\myVoucher.js
```

or

```powershell
.\run\run.ps1 -Script .\scripts\flows\endToEndFlow.js
```

---

## 📊 Reports

Reports are automatically generated via:

```javascript
handleSummary(data)
```

### Output:

* JSON:

```
reports/summary-<timestamp>.json
```

* (Optional) HTML:

```
reports/report-<timestamp>.html
```

---

## 📈 Metrics Collected

* `http_reqs` → total requests
* `http_req_duration`

  * avg
  * p95 / p99
* `http_req_failed` → error rate
* `iterations` → total executions
* `vus` → concurrency

---

## 🧠 Key Concepts

### TPS (Throughput)

```
TPS = total requests / duration
```

### Thresholds

Defined in `options.js`:

```javascript
http_req_failed: ['rate<0.001']
http_req_duration: ['avg<200', 'p(99.5)<300']
```

---

## ⚠️ Notes

* `sleep()` is used **only in flow tests** to simulate user think time
* Do NOT use `sleep()` in strict TPS SLA tests
* Ensure API returns **200** before evaluating performance

---

## 🚀 Future Improvements

* Dynamic payload generation
* Correlation (extract → reuse data)
* CI/CD integration
* Grafana dashboard (real-time monitoring)

---

## ✅ Summary

This project supports:

✔ API-level performance testing
✔ User behavior simulation
✔ Reusable architecture
✔ Report generation
✔ Scalable structure

---

Built for learning and real-world QA performance workflows.
