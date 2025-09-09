
document.addEventListener('DOMContentLoaded', function() {
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.querySelector('.close-cart');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    let cart = [];
    
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
    });
    
    
    cartIcon.addEventListener('click', function() {
        cartModal.style.display = 'block';
    });
    
    
    closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });
    
   
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = parseFloat(this.dataset.price);
            
            
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    quantity: 1
                });
            }
            
            updateCart();
           
            this.textContent = '¡Añadido!';
            setTimeout(() => {
                this.textContent = 'Añadir al carrito';
            }, 1500);
        });
    });
    
    
    function updateCart() {
        
        cartItems.innerHTML = '';
        
        let total = 0;
        let count = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            count += item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">€${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">×</button>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
     
        cartTotal.textContent = `€${total.toFixed(2)}`;
        cartCount.textContent = count;
        
        
        const decreaseButtons = document.querySelectorAll('.decrease');
        const increaseButtons = document.querySelectorAll('.increase');
        const removeButtons = document.querySelectorAll('.remove-item');
        
        decreaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const id = this.dataset.id;
                const item = cart.find(item => item.id === id);
                
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    cart = cart.filter(item => item.id !== id);
                }
                
                updateCart();
            });
        });
        
        increaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const id = this.dataset.id;
                const item = cart.find(item => item.id === id);
                item.quantity += 1;
                updateCart();
            });
        });
        
        removeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const id = this.dataset.id;
                cart = cart.filter(item => item.id !== id);
                updateCart();
            });
        });
    }
    
   
    const checkoutButton = document.querySelector('.btn-checkout');
    checkoutButton.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        
        alert('¡Gracias por tu compra! Serás redirigido a la pasarela de pago.');
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
    });
});