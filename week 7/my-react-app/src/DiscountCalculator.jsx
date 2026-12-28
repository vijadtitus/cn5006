
import { useState } from 'react';

function DiscountCalculator({ productName, price }) {
  const [discountRate, setDiscountRate] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState(null);
  const [error, setError] = useState('');

  const calculateDiscount = () => {
    const discount = Number(discountRate);

    if (discountRate === '' || discount < 0 || discount > 100) {
      setError('Please enter a discount between 0 and 100.');
      setDiscountedPrice(null);
      return;
    }

    const result = price - (price * discount / 100);

    setDiscountedPrice(result);
    setError('');
  };

  return (
    <div>
      <h1>Discount Calculator</h1>

      <h2>{productName}</h2>

      <p>Original Price: £{price.toFixed(2)}</p>

      <label>Enter Discount (%): </label>

      <input
        type="number"
        min="0"
        max="100"
        value={discountRate}
        onChange={(e) => setDiscountRate(e.target.value)}
      />

      <br /><br />

      <button onClick={calculateDiscount}>
        Calculate Discount
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {discountedPrice !== null && (
        <div>
          <h3 style={{ color: 'green' }}>
            Discounted Price: £{discountedPrice.toFixed(2)}
          </h3>
          <p>
            You save: £{(price - discountedPrice).toFixed(2)}
          </p>
        </div>
      )}
    </div>
  );
}

export default DiscountCalculator;
