let carrito = [];

function toggleModal(){
    const modal = document.getElementById('modal');
    modal.style.display = (modal.style.display === "flex") ? "none" : "flex";
}

function agregarCarrito(nombre, precio){
    const existe = carrito.find(p => p.nombre === nombre);

    if(existe){
        existe.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }

    renderCarrito();
}

function eliminar(nombre){
    carrito = carrito.filter(p => p.nombre !== nombre);
    renderCarrito();
}

function actualizar(nombre, cantidad){
    const prod = carrito.find(p => p.nombre === nombre);
    if(prod){
        prod.cantidad = Number(cantidad);
    }
    renderCarrito();
}

function renderCarrito(){
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    let total = 0;
    let contador = 0;

    carrito.forEach(p => {
        total += p.precio * p.cantidad;
        contador += p.cantidad;

        const li = document.createElement('li');
        li.className = "lista-item";

        li.innerHTML = `
            <span>${p.nombre} - $${p.precio}</span>
            <input type="number" class="cantidad" value="${p.cantidad}" min="1"
                onchange="actualizar('${p.nombre}', this.value)">
            <button onclick="eliminar('${p.nombre}')">❌</button>
        `;

        lista.appendChild(li);
    });

    document.getElementById('total').textContent = total;
    document.getElementById('contador').textContent = contador;
}
