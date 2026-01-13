import React, { useState, useEffect, useRef } from "react";

const Table = ({ title, showFilter = false }) => {
  const [rates, setRates] = useState([]);
  const [filterText, setFilterText] = useState("");
  const fetched = useRef(false); // 🔹 Track fetch

  useEffect(() => {
    if (fetched.current) return; // already fetched, skip

    fetched.current = true; // mark as fetched

    fetch(
      "https://api.currencybeacon.com/v1/latest?api_key=1SMxQumaAcC996SUXGsnlBPW44t2RR82"
    )
      .then((res) => res.json())
      .then((data) => {
        const arr = Object.entries(data.response.rates).map(([code, rate]) => ({
          code,
          rate,
        }));
        setRates(arr);
      })
      .catch((err) => console.error("API error:", err));
  }, []); // still empty dependency

  const filteredRates = rates.filter(
    (item) =>
      item.code.toLowerCase().includes(filterText.toLowerCase()) ||
      item.rate.toString().includes(filterText)
  );

  return (
    <div className="table-name">
      <h2>{title}</h2>
      {showFilter && (
        <input
          type="text"
          placeholder="Filter by currency or rate..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          style={{ marginBottom: "10px", padding: "5px", width: "300px" }}
        />
      )}
      <table cellPadding="10">
        <thead>
          <tr>
            <th>Currency</th>
            <th>Rate (Base USD)</th>
          </tr>
        </thead>
        <tbody>
          {filteredRates.length === 0 ? (
            <tr>
              <td colSpan="2">No data found</td>
            </tr>
          ) : (
            filteredRates.map((item) => (
              <tr key={item.code}>
                <td>{item.code}</td>
                <td>{item.rate}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;


