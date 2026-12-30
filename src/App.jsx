
import React from "react";

const products = [
  { id: 1, name: "iPhone 15", price: 180000 },
  { id: 2, name: "Samsung Galaxy S24", price: 165000 },
  { id: 3, name: "AirPods Pro", price: 65000 },
  { id: 4, name: "Apple Watch SE", price: 85000 },
  { id: 5, name: "Dell Laptop", price: 140000 },
  { id: 6, name: "HP Monitor", price: 35000 },
  { id: 7, name: "Asus Keyboard", price: 12000 },
  { id: 8, name: "Sony Headphones", price: 45000 },
  { id: 9, name: "Acer Laptop", price: 110000 },
  { id: 10, name: "Logitech Mouse", price: 8000 },
  { id: 11, name: "Apple iPad", price: 95000 },
  { id: 12, name: "Samsung Tablet", price: 55000 },
];

function App() {

  const lowToHigh = [...products].sort(
    (a, b) => a.price - b.price
  );

  const expensive = products
    .filter(product => product.price > 45000)
    .sort((a, b) => b.price - a.price);

  const increasedPrices = products.map(product => ({
    ...product,
    price: product.price * 1.10
  }));

  const startsWithA = products.filter(product =>
    product.name.toLowerCase().startsWith("a")
  );

  const topThree = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  const total = products.reduce(
    (sum, product) => sum + product.price, 0
  );

  const average = total / products.length;

  const averageProducts = products.map(product => ({
    ...product,
    label: product.price < average
      ? "Below Average"
      : "Above Average"
  }));

  function ProductList({ title, data, showLabel = false }) {
    return (
      <div className="section">
        <h2>{title}</h2>

        {data.map(product => (
          <div className="product" key={product.id}>
            <span>{product.name}</span>

            <span>
              Rs. {product.price.toLocaleString()}
            </span>

            {showLabel && (
              <span>{product.label}</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>React Assignment 02</h1>

      <ProductList
        title="1. Price: Low to High"
        data={lowToHigh}
      />

      <ProductList
        title="2. Price Greater Than 45000 (High to Low)"
        data={expensive}
      />

      <ProductList
        title="3. Prices Increased by 10%"
        data={increasedPrices}
      />

      <ProductList
        title="4. Products Starting with A"
        data={startsWithA}
      />

      <ProductList
        title="5. Top 3 Most Expensive Products"
        data={topThree}
      />

      <ProductList
        title="6. Average Price Labels"
        data={averageProducts}
        showLabel={true}
      />
    </div>
  );
}

export default App;
