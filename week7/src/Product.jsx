// Task 2: works out the price with VAT when the button is clicked
const Product = ({ productName, price }) => {
  const calculateVAT = () => {
    const vatRate = document.getElementById("vatRate").value;
    const priceWithVAT = Number(price) + (Number(price) * Number(vatRate)) / 100;

    document.getElementById("vatMessage").innerHTML =
      `<b style="color:green">Price including VAT: £${priceWithVAT.toFixed(2)}</b>`;
  };

  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: £{price}</p>
      <label htmlFor="vatRate">Enter VAT Rate (%): </label>
      <input type="number" id="vatRate" />
      <br /><br />
      <button onClick={calculateVAT}>Calculate VAT</button>
      <p id="vatMessage"></p>
    </div>
  );
};

export default Product;
