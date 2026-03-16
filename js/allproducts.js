let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

const cartContainer = document.getElementById('cartProductsContainer');
const favContainer = document.getElementById('favoriteProductsContainer');
const totalPriceElement = document.getElementById('totalPrice');

function renderCart() {
    cartContainer.innerHTML = '';
    let total = 0;

    if(cart.length === 0){
        cartContainer.innerHTML = `<p class="text-center">No products in cart.</p>`;
        totalPriceElement.textContent = 0;
        return;
    }

    cart.forEach(item => {
        total += item.price * item.qty;

        cartContainer.innerHTML += `
            <div class="col-md-4">
                <div class="card h-100 shadow-sm">

                    <img src="${item.image}" class="card-img-top"
                         style="height:200px; object-fit:cover;">

                    <div class="card-body d-flex flex-column">

                        <h5 class="card-title">${item.name}</h5>

                        <p class="text-muted">$${item.price}</p>

                        <p>Quantity: ${item.qty}</p>

                        <button class="btn btn-danger mt-auto remove-cart"
                                data-id="${item.id}">
                            Remove
                        </button>

                    </div>
                </div>
            </div>
        `;
    });

    totalPriceElement.textContent = total;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderFavorites() {
    favContainer.innerHTML = '';

    if(favorites.length === 0){
        favContainer.innerHTML = `<p class="text-center">No favorite products.</p>`;
        return;
    }

    favorites.forEach(item => {
        favContainer.innerHTML += `
            <div class="col-md-4">
                <div class="card h-100 shadow-sm">

                    <img src="${item.image}" class="card-img-top"
                         style="height:200px; object-fit:cover;">

                    <div class="card-body d-flex flex-column">

                        <h5 class="card-title">${item.name}</h5>

                        <p class="text-muted">$${item.price}</p>

                        <button class="btn btn-primary mb-2 move-to-cart"
                                data-id="${item.id}">
                            Add To Cart
                        </button>

                        <button class="btn btn-outline-danger remove-fav"
                                data-id="${item.id}">
                            Remove Favorite
                        </button>

                    </div>
                </div>
            </div>
        `;
    });

    localStorage.setItem('favorites', JSON.stringify(favorites));
}

document.addEventListener("click", function(e){

    // Remove from cart
    if(e.target.classList.contains("remove-cart")){
        const id = e.target.dataset.id;
        cart = cart.filter(item => item.id !== id);
        renderCart();
    }

    // Remove from favorites
    if(e.target.classList.contains("remove-fav")){
        const id = e.target.dataset.id;
        favorites = favorites.filter(item => item.id !== id);
        renderFavorites();
    }

    // Move from favorites to cart
    if(e.target.classList.contains("move-to-cart")){
        const id = e.target.dataset.id;
        const product = favorites.find(item => item.id === id);

        if(!cart.some(item => item.id === id)){
            cart.push({...product, qty:1});
        }

        favorites = favorites.filter(item => item.id !== id);

        renderCart();
        renderFavorites();
    }

});

renderCart();
renderFavorites();