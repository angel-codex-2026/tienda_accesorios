// Base de datos simulada de productos (Puedes editar precios, nombres o agregar más)
const productos = [
    {
        id: 1,
        nombre: "Cargador Carga Rápida 33W Tipo C",
        categoria: "cargadores",
        precio: 45.00,
        imagen: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        nombre: "Cable USB-C Trenzado Reforzado (2m)",
        categoria: "cargadores",
        precio: 22.00,
        imagen: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        nombre: "Funda Antigolpes Transparente Silicona",
        categoria: "fundas",
        precio: 18.00,
        imagen: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        nombre: "Mica de Vidrio Templado 9H Full Cover",
        categoria: "fundas",
        precio: 15.00,
        imagen: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        nombre: "Memoria USB 64GB Alta Velocidad 3.0",
        categoria: "audio",
        precio: 35.00,
        imagen: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        nombre: "Audífonos Inalámbricos Bluetooth TWS",
        categoria: "audio",
        precio: 65.00,
        imagen: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=60"
    }
];

let carrito = [];

// Referencias al DOM
const productsContainer = document.getElementById('products-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Renderizar productos en pantalla
function mostrarProductos(lista) {
    productsContainer.innerHTML = '';
    lista.forEach(prod => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}" class="product-img">
            <div class="product-info">
                <span class="product-category">${prod.categoria}</span>
                <h3 class="product-title">${prod.nombre}</h3>
                <p class="product-price">S/ ${prod.precio.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="agregarAlCarrito(${prod.id})">
                    <i class="fa-solid fa-plus"></i> Agregar al Carrito
                </button>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

// Filtrado de categorías
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        
        const categoria = btn.getAttribute('data-category');
        if (categoria === 'todos') {
            mostrarProductos(productos);
        } else {
            const filtrados = productos.filter(p => p.categoria === categoria);
            mostrarProductos(filtrados);
        }
    });
});

// Funciones del Carrito
function agregarAlCarrito(id) {
    const itemExistente = carrito.find(item => item.id === id);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        const producto = productos.find(p => p.id === id);
        carrito.push({ ...producto, cantidad: 1 });
    }
    actualizarCarrito();
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

function actualizarCarrito() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let totalItems = 0;

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#64748b; margin-top:2rem;">Tu carrito está vacío.</p>';
    } else {
        carrito.forEach(item => {
            total += item.precio * item.cantidad;
            totalItems += item.cantidad;

            const div = document.createElement('div');
            div.classList.add('cart-item');
            div.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.nombre} (x${item.cantidad})</h4>
                    <p>S/ ${(item.precio * item.cantidad).toFixed(2)}</p>
                </div>
                <button class="remove-btn" onclick="eliminarDelCarrito(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    cartCount.textContent = totalItems;
    cartTotalPrice.textContent = `S/ ${total.toFixed(2)}`;
}

// Abrir y cerrar modal del carrito
cartBtn.addEventListener('click', () => cartOverlay.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartOverlay.classList.remove('open'));
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) cartOverlay.classList.remove('open');
});

// Finalizar compra por WhatsApp
checkoutBtn.addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Agrega al menos un producto antes de realizar tu pedido.');
        return;
    }

    // Reemplaza este número con el tuyo (código de país + número, sin el símbolo +)
    const telefonoWhatsApp = "51999999999"; 
    
    let mensaje = "Hola MóvilStore, me gustaría realizar el siguiente pedido:\n\n";
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        mensaje += `• ${item.cantidad}x ${item.nombre} - S/ ${subtotal.toFixed(2)}\n`;
    });

    mensaje += `\n*Total a pagar: S/ ${total.toFixed(2)}*`;
    
    const url = `https://wa.me/${telefonoWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
});

// Inicializar la tienda al cargar
mostrarProductos(productos);
actualizarCarrito();