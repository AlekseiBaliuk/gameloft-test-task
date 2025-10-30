// 1. Sum of products with 10% sale
function calculateTotal(products) {
  return products.reduce((total, item) => {
    let price = item.price;
    if (item.quantity > 5) price *= 0.9; // 10% sale
    return total + price * item.quantity;
  }, 0);
}

// Example
const products = [
  { name: "Product 1", price: 10, quantity: 6 },
  { name: "Product 2", price: 20, quantity: 3 },
  { name: "Product 3", price: 30, quantity: 1 },
  { name: "Product 4", price: 40, quantity: 2 },
  { name: "Product 5", price: 50, quantity: 4 },
  { name: "Product 6", price: 60, quantity: 5 },
];
console.log("Total:", calculateTotal(products));

// 2. Image modal
const modalOverlay = document.createElement("div");
modalOverlay.style.cssText = `
  display: none;
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.6);
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const modalContainer = document.createElement("div");
modalContainer.style.cssText = `
  width: 800px;
  height: 600px;
  max-width: 90%;
  max-height: 80%;
  background: #fff;
  border-radius: 8px;
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
`;

const modalImg = document.createElement("img");
modalImg.style.cssText = `
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 4px;
`;

modalContainer.appendChild(modalImg);
modalOverlay.appendChild(modalContainer);
document.body.appendChild(modalOverlay);

document.querySelectorAll(".product img").forEach((img) => {
  img.addEventListener("click", () => {
    modalImg.src = img.src;
    modalOverlay.style.display = "flex";
  });
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.style.display = "none";
  }
});
