import product from "./product";

function Name() {
  return (
    <div className="product-name">
      <span className="name-tag">PRODUCT</span>
      <h2>{product.name}</h2>
    </div>
  );
}

export default Name;
