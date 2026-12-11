// Base de datos simulada de productos (Puedes editar precios, nombres o agregar más)
let productos = JSON.parse(localStorage.getItem('huaman_productos') || 'null') || [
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
const guardarProductos = () => localStorage.setItem('huaman_productos', JSON.stringify(productos));

// Referencias al DOM
const productsContainer = document.getElementById('products-container');
let categoriaActiva = 'todos';
const categoriaBase = [{id:'cargadores',nombre:'Cargadores y Cables'},{id:'fundas',nombre:'Fundas y Micas'},{id:'audio',nombre:'Audio y USB'}];
let categorias = JSON.parse(localStorage.getItem('huaman_categorias') || 'null') || categoriaBase;
const nombreCategoria = id => categorias.find(c=>c.id===id)?.nombre || id;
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
    if (!lista.length) { productsContainer.innerHTML = '<p class="empty-products">Aún no hay productos en esta categoría.</p>'; return; }
    lista.forEach(prod => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}" class="product-img">
            <div class="product-info">
                <span class="product-category">${nombreCategoria(prod.categoria)}</span>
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

// Filtros dinámicos para admitir categorías administrables.
function renderFiltros(){
 const cont=document.getElementById('category-filters');
 cont.innerHTML=[{id:'todos',nombre:'Todos'},...categorias].map(c=>`<button class="filter-btn ${categoriaActiva===c.id?'active':''}" data-category="${c.id}">${c.nombre}</button>`).join('');
 cont.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{categoriaActiva=btn.dataset.category;renderFiltros();renderCategoria();}));
}
renderFiltros();
function renderCategoria() { mostrarProductos(categoriaActiva === 'todos' ? productos : productos.filter(p => p.categoria === categoriaActiva)); }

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
    const telefonoWhatsApp = obtenerWhatsApp();
    
    let mensaje = "Hola Inversiones Huaman SAC, me gustaría realizar el siguiente pedido:\n\n";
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

// Panel administrativo local. Para una tienda publicada, la autenticación debe validarse en servidor.
const adminOverlay = document.getElementById('admin-overlay');
const adminContent = document.getElementById('admin-content');
const adminPassKey = 'huaman_admin_hash';
const hashClave = async clave => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clave)))).map(x=>x.toString(16).padStart(2,'0')).join('');
document.getElementById('admin-open').addEventListener('click', () => { adminOverlay.classList.add('open'); mostrarAccesoAdmin(); });
document.getElementById('admin-close').addEventListener('click', () => adminOverlay.classList.remove('open'));
adminOverlay.addEventListener('click', e => { if(e.target===adminOverlay) adminOverlay.classList.remove('open'); });
function mostrarAccesoAdmin(){
 const primera=!localStorage.getItem(adminPassKey);
 adminContent.innerHTML=`<h2 id="admin-title">${primera?'Crear clave de administrador':'Acceso de administrador'}</h2><p class="admin-note">${primera?'Define una contraseña para este navegador.':'Ingresa tu contraseña para gestionar el catálogo.'} La clave y los cambios quedan guardados en este dispositivo.</p><form id="admin-login" class="admin-form"><label class="wide">Contraseña<input type="password" id="admin-password" minlength="8" required autocomplete="current-password"></label><button class="admin-submit wide">${primera?'Guardar contraseña':'Ingresar'}</button></form>`;
 document.getElementById('admin-login').addEventListener('submit',async e=>{e.preventDefault();const clave=document.getElementById('admin-password').value;const hash=await hashClave(clave);if(primera){localStorage.setItem(adminPassKey,hash);abrirGestor();}else if(hash===localStorage.getItem(adminPassKey)){abrirGestor();}else alert('Contraseña incorrecta.');});
}
function abrirGestor(){
 adminContent.innerHTML=`<h2 id="admin-title">Administrar catálogo</h2><div class="admin-settings"><form id="settings-form" class="admin-form"><label class="wide">WhatsApp de contacto<input id="whatsapp-number" type="tel" inputmode="tel" placeholder="51987654321 o 987654321" required value="${localStorage.getItem('huaman_whatsapp')||'51999999999'}"><small>Perú: escribe tu número de 9 dígitos o incluye 51. No escribas el signo +.</small></label><button class="admin-submit wide">Guardar número de WhatsApp</button></form><form id="password-form" class="admin-form"><label>Contraseña actual<input id="old-password" type="password" required></label><label>Nueva contraseña (mínimo 8)<input id="new-password" type="password" minlength="8" required></label><button class="admin-submit wide">Cambiar contraseña</button></form></div><h3 class="admin-subtitle">Categorías</h3><form id="category-form" class="admin-form"><label class="wide">Nombre de la nueva categoría<input id="category-name" required maxlength="40" placeholder="Ej.: Smartwatch"></label><button class="admin-submit wide">Añadir categoría</button></form><div class="admin-categories" id="admin-categories"></div><h3 class="admin-subtitle">Productos</h3><p class="admin-note">Completa el formulario para añadir un producto. Las imágenes se ajustan al espacio de cada tarjeta.</p><form id="product-form" class="admin-form"><input type="hidden" id="prod-id"><label>Nombre<input id="prod-name" required maxlength="90"></label><label>Categoría<select id="prod-category"></select></label><label>Precio (S/)<input id="prod-price" type="number" min="0.01" step="0.01" required></label><label>Imagen (URL)<input id="prod-image" type="url" placeholder="https://..."></label><label class="wide">O subir imagen<input id="prod-file" type="file" accept="image/*"></label><button class="admin-submit wide" id="save-product">Añadir producto</button><button class="admin-clear wide" type="button" id="clear-product">Limpiar formulario</button></form><div class="admin-products" id="admin-products"></div><button class="admin-action" id="admin-logout" style="margin-top:1rem">Cerrar sesión</button>`;
 function refrescarOpcionesCategoria(){document.getElementById('prod-category').innerHTML=categorias.map(c=>`<option value="${c.id}">${c.nombre}</option>`).join('');}
 document.getElementById('category-form').addEventListener('submit',e=>{e.preventDefault();const nombre=document.getElementById('category-name').value.trim();if(!nombre)return;const id=nombre.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');if(!id||categorias.some(c=>c.id===id)){alert('Esa categoría ya existe o el nombre no es válido.');return;}categorias.push({id,nombre});localStorage.setItem('huaman_categorias',JSON.stringify(categorias));categoriaActiva=id;renderFiltros();renderCategoria();refrescarOpcionesCategoria();renderCategoriasAdmin();e.target.reset();});
 document.getElementById('settings-form').addEventListener('submit',e=>{e.preventDefault();const typed=document.getElementById('whatsapp-number').value.trim().replace(/\D/g,'');const number=typed.length===9?'51'+typed:typed;if(number.length<10||number.length>15){alert('Ingresa un número válido con código de país. Para Perú puedes escribir 9 dígitos.');return;}localStorage.setItem('huaman_whatsapp',number);actualizarContacto();alert('WhatsApp guardado. Usa el enlace de Contacto para verificarlo.');});
 document.getElementById('password-form').addEventListener('submit',async e=>{e.preventDefault();if(await hashClave(document.getElementById('old-password').value)!==localStorage.getItem(adminPassKey)){alert('La contraseña actual no coincide.');return;}localStorage.setItem(adminPassKey,await hashClave(document.getElementById('new-password').value));e.target.reset();alert('Contraseña actualizada.');});
 const fileInput=document.getElementById('prod-file');
 document.getElementById('product-form').addEventListener('submit',e=>{e.preventDefault();const id=Number(document.getElementById('prod-id').value)||Date.now();const old=productos.find(p=>p.id===id);const file=fileInput.files[0];const save=imagen=>{const p={id,nombre:document.getElementById('prod-name').value.trim(),categoria:document.getElementById('prod-category').value,precio:Number(document.getElementById('prod-price').value),imagen:imagen||old?.imagen||'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=70'};productos=old?productos.map(x=>x.id===id?p:x):[...productos,p];guardarProductos();renderCategoria();renderFilas();renderCategoriasAdmin();e.target.reset();document.getElementById('prod-id').value='';document.getElementById('save-product').textContent='Añadir producto';alert(old?'Producto actualizado.':'Producto añadido al catálogo.');}; if(file){const reader=new FileReader();reader.onload=()=>save(reader.result);reader.readAsDataURL(file);}else save(document.getElementById('prod-image').value.trim());});
 document.getElementById('clear-product').onclick=()=>{document.getElementById('product-form').reset();document.getElementById('prod-id').value='';document.getElementById('save-product').textContent='Añadir producto';};
 function renderCategoriasAdmin(){document.getElementById('admin-categories').innerHTML=categorias.map(c=>`<div class="admin-row"><span>${c.nombre}</span><button data-remove-category="${c.id}" ${productos.some(p=>p.categoria===c.id)?'disabled title="Mueve o elimina sus productos antes"':''}>Eliminar</button></div>`).join('');document.querySelectorAll('[data-remove-category]').forEach(b=>b.onclick=()=>{const id=b.dataset.removeCategory;if(productos.some(p=>p.categoria===id))return;if(confirm('¿Eliminar esta categoría?')){categorias=categorias.filter(c=>c.id!==id);localStorage.setItem('huaman_categorias',JSON.stringify(categorias));if(categoriaActiva===id)categoriaActiva='todos';renderFiltros();renderCategoria();refrescarOpcionesCategoria();renderCategoriasAdmin();}});}
 function renderFilas(){document.getElementById('admin-products').innerHTML=productos.map(p=>`<div class="admin-row"><span><b>${p.nombre}</b><br>S/ ${p.precio.toFixed(2)}</span><span><button data-edit="${p.id}" class="admin-action">Editar</button> <button data-delete="${p.id}">Eliminar</button></span></div>`).join('');document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{const p=productos.find(x=>x.id===Number(b.dataset.edit));document.getElementById('prod-id').value=p.id;document.getElementById('prod-name').value=p.nombre;document.getElementById('prod-category').value=p.categoria;document.getElementById('prod-price').value=p.precio;document.getElementById('prod-image').value=p.imagen.startsWith('data:')?'':p.imagen;document.getElementById('save-product').textContent='Guardar cambios';document.getElementById('product-form').scrollIntoView({behavior:'smooth'});});document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('¿Eliminar este producto?')){productos=productos.filter(p=>p.id!==Number(b.dataset.delete));guardarProductos();renderCategoria();renderFilas();renderCategoriasAdmin();}});}
 refrescarOpcionesCategoria();renderCategoriasAdmin();renderFilas();document.getElementById('admin-logout').onclick=mostrarAccesoAdmin;
}
function obtenerWhatsApp(){const typed=(localStorage.getItem('huaman_whatsapp')||'51999999999').replace(/\D/g,'');return typed.length===9?'51'+typed:typed;}
function actualizarContacto(){const number=obtenerWhatsApp();const link=document.getElementById('contact-whatsapp');if(link){link.href=`https://wa.me/${number}?text=${encodeURIComponent('Hola, quisiera consultar sobre sus productos.')}`;link.innerHTML=`<i class="fa-brands fa-whatsapp"></i> Escríbenos por WhatsApp: +${number}`;}}
actualizarContacto();
