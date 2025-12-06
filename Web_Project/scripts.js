console.log("Website Loaded.");
function filterMenu(category) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (category === "all") {
            card.style.display = "block";
        } else {
            if (card.classList.contains(category)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        }
    });
}

let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    updateCartUI();
}

function updateCartUI() {
    let cartList = document.getElementById("cart-list");
    let totalBox = document.getElementById("total");

    cartList.innerHTML = "";

    cart.forEach(item => {
        let div = document.createElement("div");
        div.textContent = `${item.name} - $${item.price}`;
        cartList.appendChild(div);
    });

    totalBox.textContent = total;
}

function confirmOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Order confirmed! Your food is being prepared 😋🔥");

    cart = [];
    total = 0;
    updateCartUI();
}