const products=[
{id:1,name:'Wireless Headphones',price:2000,category:'Electronics',rating:4.5,image:'https://picsum.photos/300?1'},
{id:2,name:'Smart Watch',price:3000,category:'Electronics',rating:4.3,image:'https://picsum.photos/300?2'},
{id:3,name:'Sports Shoes',price:2500,category:'Fashion',rating:4.8,image:'https://picsum.photos/300?3'},
{id:4,name:'Backpack',price:1500,category:'Fashion',rating:4.2,image:'https://picsum.photos/300?4'},
{id:5,name:'Bluetooth Speaker',price:1800,category:'Electronics',rating:4.4,image:'https://picsum.photos/300?5'},
{id:6,name:'T-Shirt',price:700,category:'Fashion',rating:4.1,image:'https://picsum.photos/300?6'}
];

let cart=JSON.parse(localStorage.getItem('cart'))||[];

function displayProducts(list){
const div=document.getElementById('products');
div.innerHTML='';
list.forEach(p=>{
div.innerHTML+=`
<div class="product">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<p>⭐ ${p.rating}</p>
<p>${p.category}</p>
<button onclick="addToCart(${p.id})">Add To Cart</button>
</div>`;
});
}

function addToCart(id){
cart.push(products.find(p=>p.id===id));
saveCart();updateCart();
}

function updateCart(){
let area=document.getElementById('cartItems');
area.innerHTML='';
cart.forEach((item,index)=>{
area.innerHTML+=`
<p>${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">❌</button></p>`;
});
document.getElementById('cartCount').innerText=cart.length;
document.getElementById('totalPrice').innerText=cart.reduce((s,i)=>s+i.price,0);
}

function removeItem(i){
cart.splice(i,1);
saveCart();updateCart();
}

function saveCart(){
localStorage.setItem('cart',JSON.stringify(cart));
}

document.getElementById('search').addEventListener('input',e=>{
const t=e.target.value.toLowerCase();
displayProducts(products.filter(p=>p.name.toLowerCase().includes(t)));
});

document.getElementById('categoryFilter').addEventListener('change',e=>{
const c=e.target.value;
displayProducts(c==='All'?products:products.filter(p=>p.category===c));
});

document.getElementById('darkModeBtn').onclick=()=>{
document.body.classList.toggle('dark');
};

document.getElementById('cartBtn').onclick=()=>{
document.getElementById('cartSidebar').classList.toggle('open');
};

displayProducts(products);
updateCart();
