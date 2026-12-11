import Product from "../product/Product";
import './main.css';
function Main() {
  const products = [
    {
      name: "Product 1",
      price: "$99.99",
      description: "Description for Product 1"
    },
    {
      name: "Product 2",
      price: "$149.99",
      description: "Description for Product 2"
    },
    {
      name: "Product 3",
      price: "$199.99",
      description: "Description for Product 3"
    },
    {
      name: "Product 4",
      price: "$249.99",
      description: "Description for Product 4"
    },
    {
      name: "Product 5",
      price: "$299.99",
      description: "Description for Product 5"
    }
  ];

  return (
    <div className="main">
      <div className="main-banner">
        <h3>Main banner</h3>
      </div>
      <p>Welcome to main component!</p>

      <div className="main-products">
        <h3>Products On Sale</h3>

        <div className="product-list">
          {
            products.map((prod, index) => (
              <Product key={index} name={prod.name} price={prod.price} description={prod.description} />
            ))
          }

        </div>

      </div>
    </div>
  );
}

export default Main;