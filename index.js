import {products} from "./data.js"
import {cart, deleteCart,calculateCartQuantity} from "./cart.js"

const productGrid = document.querySelector('.js-container-all');
const cartItemsEl = document.querySelector('.cart-items');
const cartTotalEl = document.querySelector('.cart-total');
const cartCountEl = document.querySelector('.cart-count');

// RENDER PRODUCTS
products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'card';

  card.innerHTML = `
    <div class="image-wrapper">
      <img src="${product.image}" alt="${product.name}">
      <div class="quantity-selector">
        <button class="qty-btn minus">-</button>
        <span class="qty-count">0</span>
        <button class="qty-btn plus">+</button>
      </div>
    </div>
    <div class="card-info">
      <p><small>${product.category}</small></p>
      <strong>${product.name}</strong>
      <h3>$${product.priceCents.toFixed(2)}</h3>
      <button class="add-to-cart-btn" disabled>Add to Cart</button>
    </div>
  `;
updatCart()
  let quantity = 0;
  const minusBtn = card.querySelector('.minus');
  const plusBtn = card.querySelector('.plus');
  const qtyDisplay = card.querySelector('.qty-count');
  const addToCartBtn = card.querySelector('.add-to-cart-btn');

  plusBtn.addEventListener('click', () => {
    quantity++;
    qtyDisplay.textContent = quantity;
    addToCartBtn.disabled = quantity === 0;
  
  });

  minusBtn.addEventListener('click', () => {
    if (quantity > 0) quantity--;
    qtyDisplay.textContent = quantity;
    addToCartBtn.disabled = quantity === 0;
  });

  addToCartBtn.addEventListener('click', () => {
     let existingItem;
 cart.forEach((item)=>{
 
  if (item.id===product.id){
    existingItem=item
  }
})
   /* const existingItem = cart.find(item => item.id === product.id);*/
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    quantity = 0;
    qtyDisplay.textContent = 0;
    addToCartBtn.disabled = true;
    updatCart()
    renderCart();
    
  });

  productGrid.appendChild(card);
});

// RENDER CART
function renderCart(){
  cartItemsEl.innerHTML = '';
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const quantity = Number(item.quantity);
    const price = Number(item.priceCents)
    total += price * quantity;
    count += quantity;

    const div = document.createElement('div');
    div.className = 'cart-item js-cart-item';
    div.innerHTML = `
      <span>${item.name}</span>
      <div class="yumm">
      <p>${quantity} x $${price.toFixed(2)}</p>
      <button class=" delete js-delete-link"data-product-id="${item.id}"><img src="/assets/images/icon-remove-item.svg" alt=""></button>
      </div>
    `;
 const del= div.querySelector('.js-delete-link')
   del.addEventListener('click',()=>{
    const productId=del.dataset.productId
    deleteCart(productId)
    const container=document.querySelector('.js-cart-item')
    container.remove()
    updatCart()
    renderCart()
   
   })
    
  
    cartItemsEl.appendChild(div);
    
  });

  cartTotalEl.textContent = `${total.toFixed(2)}`;
  cartCountEl.textContent = count;
  
  
}  
function updatCart(){
  const quantity=calculateCartQuantity()
  document.querySelector('.js-cart-quantity').innerHTML=quantity
}