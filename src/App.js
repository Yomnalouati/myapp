import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Card, Badge, Button } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import ProductImage from "./Image";

// Provide your first name here, or leave empty string "" to see the default greeting
const firstName = "Alex";

function App() {
  const hasName = firstName && firstName.trim() !== "";

  return (
    <div className="app-wrapper">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="content-center">
        <header className="store-header">
          <span className="store-logo">◈ LUMINARY</span>
          <span className="store-tagline">Premium Audio Goods</span>
        </header>

        <Card className="product-card">
          <div className="card-image-section">
            <ProductImage />
            <Badge className="badge-new">NEW DROP</Badge>
          </div>

          <Card.Body className="card-body-custom">
            <div className="card-top-row">
              <Name />
              <Price />
            </div>

            <div className="divider" />

            <Description />

            <div className="card-actions">
              <Button className="btn-add-cart">Add to Cart</Button>
              <Button className="btn-wishlist">♡</Button>
            </div>

            <div className="card-footer-info">
              <span>⚡ In Stock</span>
              <span>🔒 Secure Checkout</span>
              <span>↩ 30-Day Returns</span>
            </div>
          </Card.Body>
        </Card>

        <div className="greeting-section">
          {hasName ? (
            <>
              <div className="greeting-avatar">
                <img
                  src={`https://api.dicebear.com/7.x/lorelei/svg?seed=${firstName}&backgroundColor=0f0f23`}
                  alt="avatar"
                  className="avatar-img"
                />
              </div>
              <div className="greeting-text">
                <span className="greeting-wave">👋</span>
                <span>Hello, <strong>{firstName}</strong>! Great taste in audio.</span>
              </div>
            </>
          ) : (
            <div className="greeting-text">
              <span className="greeting-wave">👋</span>
              <span>Hello, there!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
