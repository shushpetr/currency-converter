function Result({ result, toCurrency }) {
  return (
    <div>
      <h2 className="result">Result</h2>
      <p>
        {result ? `${result} ${toCurrency}`
          : "No conversion yet"}
      </p>
    </div>
  );
}

export default Result;
