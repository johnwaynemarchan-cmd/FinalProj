function addToCart(id){

    let product = products.find(p => p.id === id);
    let existing = cart.find(item => item.id === id);

    if(existing){
        existing.qty++;
    }else{
        cart.push({...product, qty:1});
    }

    displayCart();
}

// ➕ INCREMENT
function increaseQty(id){
    let item = cart.find(p => p.id === id);
    if(item){
        item.qty++;
    }
    displayCart();
}

// ➖ DECREMENT
function decreaseQty(id){
    let item = cart.find(p => p.id === id);

    if(item){
        item.qty--;

        // remove if 0
        if(item.qty <= 0){
            cart = cart.filter(p => p.id !== id);
        }
    }

    displayCart();
}

function displayCart(){

    let html = "";
    let total = 0;
    let count = 0;

    if(cart.length === 0){
        document.getElementById("cart-parent").innerHTML = "Cart is empty";
        document.getElementById("total").innerText = "Total: ₱0";
        document.getElementById("cart-count").innerText = 0;
        return;
    }

    cart.forEach(item => {

        let subtotal = item.price * item.qty;
        total += subtotal;
        count += item.qty;

        html += `
        <div class="cart-item">
            ${item.name}<br>
            ₱${item.price} x ${item.qty} = ₱${subtotal}<br>

            <button onclick="decreaseQty(${item.id})">−</button>
            <button onclick="increaseQty(${item.id})">+</button>
        </div>
        `;
    });

    document.getElementById("cart-parent").innerHTML = html;
    document.getElementById("total").innerText = "Total: ₱" + total;
    document.getElementById("cart-count").innerText = count;
}

function clearCart(){
    cart = [];
    displayCart();
}