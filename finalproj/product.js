function displayProducts(){

let html = "";

products.forEach(product => {

html += `
<div class="card">

<img src="${product.image}" alt="image not found">

<h3>${product.name}</h3>
<p>₱${product.price}</p>

<button onclick="addToCart(${product.id})">
Add to Cart
</button>

</div>
`;

});

document.getElementById("product-parent").innerHTML = html;
}

displayProducts();