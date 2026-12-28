import { useState } from "react";
import "./Calculator.css";

const keys = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "=", "+",
];

function calculate(first, operator, second) {
  const a = Number(first);
  const b = Number(second);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") {
    if (b === 0) return "Cannot divide by zero";
    result = a / b;
  }

  // rounding hides decimal errors such as 0.1 + 0.2 = 0.30000000000000004
  return String(Number(result.toPrecision(12)));
}

function Calculator() {
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState("");

  const clear = () => {
    setFirst("");
    setOperator("");
    setSecond("");
    setResult("");
  };

  const addDigit = (digit) => {
    // a digit typed after an answer starts a new sum
    if (result !== "") {
      clear();
      setFirst(digit === "." ? "0." : digit);
      return;
    }
    const current = operator ? second : first;
    if (digit === "." && current.includes(".")) return;
    let next = current + digit;
    if (current === "" && digit === ".") next = "0.";
    if (current === "0" && digit !== ".") next = digit;

    if (operator) setSecond(next);
    else setFirst(next);
  };

  const chooseOperator = (op) => {
    if (result !== "") {
      // carry on from the last answer, unless it was an error
      if (Number.isNaN(Number(result))) return;
      setFirst(result);
      setSecond("");
      setResult("");
      setOperator(op);
    } else if (first !== "" && second === "") {
      setOperator(op);
    }
  };

  const handleKey = (key) => {
    if (key === "=") {
      if (second !== "" && result === "") setResult(calculate(first, operator, second));
    } else if ("+-*/".includes(key)) {
      chooseOperator(key);
    } else {
      addDigit(key);
    }
  };

  return (
    <div className="calculator">
      <h1>Calculator</h1>
      <div className="screen">
        <div className="sum">{first} {operator} {second}{result !== "" && " ="}</div>
        <div className="answer">{result || second || first || "0"}</div>
      </div>
      <div className="keys">
        {keys.map((key) => (
          <button key={key} type="button" onClick={() => handleKey(key)}>{key}</button>
        ))}
        <button type="button" className="clear" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}

export default Calculator;
