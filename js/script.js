// Get elements
const shopButton = document.getElementById('shopBtn');
const cartButtons = document.querySelectorAll('.add-to-cart');

// Alert when clicking "Shop Now"
shopButton.addEventListener('click', () => {
    alert('Welcome to our shop! Start browsing our books below.');
});

// Alert when adding to cart
cartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const bookName = e.target.parentElement.querySelector('h3').innerText;
        alert(`${bookName} has been added to your cart! 🛒`);
    });
});