// Product Data
const products = [
{
id:1,
name:"Smartphone",
price:15000,
category:"electronics",
image:"images/phone.jpeg"
},

{
id:2,
name:"Laptop",
price:55000,
category:"electronics",
image:"images/laptop.jpg"
},

{
id:3,
name:"T-Shirt",
price:800,
category:"fashion",
image:"images/tshirt.jpg"
},

{
id:4,
name:"Shoes",
price:2000,
category:"fashion",
image:"images/shoes.jpg"
}
];

// Cart array
let cart = [];

// Select elements
const container = document.getElementById("product-container");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Display products
function displayProducts(productList){

container.innerHTML="";

productList.forEach(product=>{

const card = document.createElement("div");
card.className="product";

card.innerHTML = `
<img src="${product.image}" width="150">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
<button onclick="addToCart(${product.id})">Add to Cart</button>
`;

container.appendChild(card);

});

}

// Show products initially
displayProducts(products);


// Add to cart
function addToCart(id){

const product = products.find(p => p.id === id);

cart.push(product);

updateCart();

}


// Update cart
function updateCart(){

cartCount.textContent = cart.length;

cartItems.innerHTML="";

let total = 0;

cart.forEach(item => {

const div = document.createElement("div");

div.textContent = item.name + " - ₹" + item.price;

cartItems.appendChild(div);

total += item.price;

});

cartTotal.textContent = total;

}


// Open cart
document.getElementById("cart-btn").onclick = function(){

document.getElementById("cart-modal").classList.remove("hidden");

}


// Close cart
document.getElementById("close-cart").onclick = function(){

document.getElementById("cart-modal").classList.add("hidden");

}


// Category filter
document.getElementById("category-filter").addEventListener("change",function(e){

const value = e.target.value;

if(value === "all"){
displayProducts(products);
}
else{

const filtered = products.filter(p => p.category === value);

displayProducts(filtered);

}

});


// Sort products
document.getElementById("sort").addEventListener("change",function(e){

let sorted = [...products];

if(e.target.value === "low"){
sorted.sort((a,b) => a.price - b.price);
}

if(e.target.value === "high"){
sorted.sort((a,b) => b.price - a.price);
}

displayProducts(sorted);

});