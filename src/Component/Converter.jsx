import React, { useState, useEffect } from "react";
import Amount from "./Amount";
import Table from "./Table";
import "../App.css";

const Converter = () => {
  const [amount, setAmount] = useState(null); // null by default
  const [source, setSource] = useState("USD");
  const [target, setTarget] = useState("INR");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Conversion effect
  useEffect(() => {
    if (amount === null) return; // allow 0

    setLoading(true);

    fetch(
      `http://localhost:9090/api/convert?source=${source}&target=${target}&amount=${amount}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("API failed");
        return res.json();
      })
      .then((data) => {
        const rate = data.rate[target];
        setResult((amount * rate).toFixed(2)); // multiply by number
      })
      .catch((err) => {
        console.error("API failed:", err);
        setResult(null);
      })
      .finally(() => setLoading(false));
  }, [amount, source, target]);

  return (
    <div className="converter-page">
      <h1>Currency Converter</h1>

      <div className="converter-row">
        <div className="currency-select">
          <label>Source Currency</label>
          <select
            className="field"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>

        <div className="currency-select">
          <label>Target Currency</label>
          <select
            className="field"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>

        {/* Amount + Convert */}
        <Amount
          onConvert={(val) => setAmount(val)} // val is a number
        />
      </div>

      {loading && <p>Converting...</p>}
      {result !== null && (
        <h3>
          {amount} {source} = {result} {target}
        </h3>
      )}

      <Table title="All Currencies (USD base)" showFilter={true} />
    </div>
  );
};

export default Converter;






