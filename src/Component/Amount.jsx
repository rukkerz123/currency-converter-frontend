import React, { useState } from "react";

const Amount = ({ onConvert }) => {
  const [amount, setAmount] = useState("");

  const handleClick = () => {
    if (amount === "" || isNaN(amount)) {
      alert("Please enter amount");
      return;
    }
    onConvert(Number(amount)); // ✅ convert to number
  };

  return (
    <div className="vbn">
      <label>Amount</label>
      <input
        type="number"
        className="field"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button className="bty" onClick={handleClick}>
        Convert
      </button>
    </div>
  );
};

export default Amount;



