import { useState } from "react";
import CurrencyForm from "./components/CurrencyForm";
import Result from "./components/Result";

function App() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("AMD");
  const [result, setResult] = useState("");

 const handleSwap = () => {
  const swap = fromCurrency;

  setFromCurrency(toCurrency);
  setToCurrency(swap);
};

  const handleConvert = async () => {
   
    try {
      const response = await fetch(`https://v6.exchangerate-api.com/v6/4a4e405ce00d4194638dd68c/latest/${fromCurrency}`);

      const data = await response.json();

      const rate = data.conversion_rates[toCurrency];

      const convertedAmount = Number(amount) * rate;

      setResult(convertedAmount);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="form">
      <h1>Currency Converter</h1>
      <CurrencyForm
        amount={amount}
        setAmount={setAmount}
        fromCurrency={fromCurrency}
        setFromCurrency={setFromCurrency}
        toCurrency={toCurrency}
        setToCurrency={setToCurrency}
        handleConvert={handleConvert}
         handleSwap={handleSwap}
      />
      <Result
        result={result}
        fromCurrency={fromCurrency}
        toCurrency={toCurrency}
      />
    </div>
  );
}
export default App;
