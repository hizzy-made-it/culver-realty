import { useState } from "react";

const fields = [
  "Scheduled monthly rent ($)",
  "Vacancy allowance (%)",
  "Management fee (% of collected rent)",
  "Mortgage principal and interest ($)",
  "Property taxes, insurance and HOA ($)",
  "Maintenance, reserves and other costs ($)"
];
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function estimate(values) {
  const nums = values.map(Number);
  if (values.some(v => v.trim() === "") || nums.some(n => !Number.isFinite(n) || n < 0 || n > 1e9)) {
    return "Fill every field with a number from 0 to 1 billion. Use zero where appropriate.";
  }
  const [rent, vacancy, fee, loan, fixed, reserves] = nums;
  if (vacancy > 100 || fee > 100) return "Vacancy and management percentages must be between 0 and 100.";
  const collected = rent * (1 - vacancy / 100);
  const net = collected * (1 - fee / 100) - loan - fixed - reserves;
  return "Collected rent after vacancy: " + usd.format(collected) + ". Estimated monthly cash flow: " + usd.format(net) + ". Annualized: " + usd.format(net * 12) + ".";
}

export default function RentalCashFlow() {
  const [values, setValues] = useState(fields.map(() => ""));
  return (
    <section aria-labelledby="RentalCashFlow-title" id="rental-cash-flow"
      style={{ maxWidth: 940, width: "94%", margin: "3rem auto", borderRadius: 18, background: "#0a192f", color: "#fff", padding: "clamp(20px,4vw,48px)", lineHeight: 1.6 }}>
      <h2 id="RentalCashFlow-title" className="font-serif" style={{ color: "#fff", fontSize: "clamp(25px,4vw,38px)", lineHeight: 1.15 }}>Rental cash flow calculator</h2>
      <p style={{ margin: "1rem 0" }}>Estimate monthly cash flow before income tax. Enter monthly amounts in USD and use zero where a cost does not apply. Count taxes and insurance only once.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: 18 }}>
        {fields.map((label, index) => (
          <label key={label} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 6 }}>
            {label}
            <input type="number" inputMode="decimal" min="0" step="any" value={values[index]}
              style={{ width: "100%", minWidth: 0, padding: 12, fontSize: 16, borderRadius: 6, background: "white", color: "#111827" }}
              onChange={event => setValues(values.map((v, k) => k === index ? event.target.value : v))} />
          </label>
        ))}
      </div>
      <output aria-live="polite" aria-atomic="true" style={{ display: "block", padding: 18, margin: "20px 0", background: "#f9f3e6", color: "#101f36", borderRadius: 10, fontWeight: 600 }}>
        {estimate(values)}
      </output>
      <p>The calculation subtracts management fees and the costs above from rent after vacancy. It assumes the same amounts for twelve months and excludes purchase and sale expenses.</p>
      <button type="button" onClick={() => setValues(fields.map(() => ""))} style={{ minHeight: 44, marginTop: 12, textDecoration: "underline", color: "#fff" }}>Reset</button>

    </section>
  );
}
