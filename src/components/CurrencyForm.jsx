function CurrencyForm({ amount, setAmount, fromCurrency, setFromCurrency, toCurrency, setToCurrency, handleConvert, handleSwap
}) {
  return (
    <div className="currencyForm">
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
      />

      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="RUB">RUB</option>
        <option value="AMD">AMD</option>

      </select>
      <button onClick={handleSwap} className="swapBtn">
        ⇅
      </button>
      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        <option value="AMD">AMD</option>
        <option value="RUB">RUB</option>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
      </select>

      <button onClick={handleConvert}>
        Convert
      </button>
    </div>
  );
}
export default CurrencyForm;

