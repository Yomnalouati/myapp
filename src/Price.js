import product from "./product";

function Price() {
  return (
    <div className="product-price">
      <span className="currency">$</span>
      <span className="amount">{product.price.toFixed(2)}</span>
      <span className="price-label">FREE SHIPPING</span>
    </div>
  );
}

export default Price;
