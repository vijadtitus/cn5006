import { useState } from "react";

// Task 1: click counter
function ClickCounter() {
  const [count, setCount] = useState(0);

  const ClickHandle = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div>
      <h1>Click Count: {count}</h1>
      <button type="button" onClick={ClickHandle}>
        Click Me ({count})
      </button>
    </div>
  );
}

export default ClickCounter;
