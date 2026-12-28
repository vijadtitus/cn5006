// Week 7 portfolio: works out a discounted price
const DiscountCalculator = ({ productName, price }) => {
  const calculateDiscount = () => {
    const input = document.getElementById("discountRate").value;
    const discount = Number(input);
    const message = document.getElementById("discountMessage");

    if (input === "" || discount < 0 || discount > 100) {
      message.innerHTML = `<b style="color:red">Enter a discount from 0 to 100</b>`;
      return;
    }

    const finalPrice = Number(price) - (Number(price) * discount) / 100;
    message.innerHTML =
      `<b style="color:blue">Price after discount: £${finalPrice.toFixed(2)}</b>`;
  };

  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: £{price}</p>
      <label htmlFor="discountRate">Enter Discount (%): </label>
      <input type="number" id="discountRate" min="0" max="100" />
      <br /><br />
      <button onClick={calculateDiscount}>Calculate Discount</button>
      <p id="discountMessage"></p>
    </div>
  );
};

export default DiscountCalculator;
