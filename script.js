const productos = [
  { id: 1, nombre: "El diario de ana frank", precio: 10.99, stock: 5 },
  { id: 2, nombre: "Rompiendo el circulo", precio: 12.99, stock: 4 },
  { id: 3, nombre: "lazarillo de tormes", precio: 9.50, stock: 3 },
  { id: 4, nombre: "1984", precio: 11.75, stock: 6 },
];

let carrito = [];

function mostrarProductos() {
  const contenedor = document.getElementById("lista-productos");
  contenedor.innerHTML = "";

  productos.forEach(producto => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <strong>${producto.nombre}</strong> - $${producto.precio.toFixed(2)} (Stock: ${producto.stock})
      <br/>
      <input type="number" min="1" max="${producto.stock}" id="cantidad-${producto.id}" placeholder="Cantidad"/>
      <button onclick="agregarAlCarrito(${producto.id})">Agregar</button>
    `;
    contenedor.appendChild(div);
  });
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const cantidadInput = document.getElementById(`cantidad-${id}`);
  const cantidad = parseInt(cantidadInput.value);

  if (isNaN(cantidad) || cantidad < 1) {
    alert("Ingrese una cantidad válida.");
    return;
  }

  if (cantidad > producto.stock) {
    alert("No hay suficiente stock disponible.");
    return;
  }

  const enCarrito = carrito.find(item => item.id === id);

  if (enCarrito) {
    if (enCarrito.cantidad + cantidad > producto.stock) {
      alert("Supera el stock disponible.");
      return;
    }
    enCarrito.cantidad += cantidad;
  } else {
    carrito.push({ ...producto, cantidad });
  }

  producto.stock -= cantidad;
  mostrarProductos();
  actualizarCarrito();
}

function eliminarDelCarrito(id) {
  const index = carrito.findIndex(item => item.id === id);
  if (index > -1) {
    const productoEnCarrito = carrito[index];
    const productoOriginal = productos.find(p => p.id === id);
    productoOriginal.stock += productoEnCarrito.cantidad;
    carrito.splice(index, 1);
    mostrarProductos();
    actualizarCarrito();
  }
}

function actualizarCarrito() {
  const tbody = document.getElementById("carrito-items");
  tbody.innerHTML = "";

  let total = 0;

  carrito.forEach(item => {
    const fila = document.createElement("tr");
    const totalProducto = item.precio * item.cantidad;
    total += totalProducto;

    fila.innerHTML = `
      <td>${item.nombre}</td>
      <td>${item.cantidad}</td>
      <td>$${item.precio.toFixed(2)}</td>
      <td>$${totalProducto.toFixed(2)}</td>
      <td><button onclick="eliminarDelCarrito(${item.id})">❌</button></td>
    `;

    tbody.appendChild(fila);
  });

  document.getElementById("total").textContent = `Total: $${total.toFixed(2)}`;
}

document.getElementById("confirmar-compra").addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  mostrarFactura();
});

function mostrarFactura() {
  const factura = document.getElementById("detalle-factura");
  factura.innerHTML = "";

  let subtotal = 0;
  let html = `
    <table>
      <thead>
        <tr>
          <th>Producto</th><th>Cantidad</th><th>Precio Unitario</th><th>Total</th>
        </tr>
      </thead>
      <tbody>
  `;

  carrito.forEach(item => {
    const totalProducto = item.precio * item.cantidad;
    subtotal += totalProducto;
    html += `
      <tr>
        <td>${item.nombre}</td>
        <td>${item.cantidad}</td>
        <td>$${item.precio.toFixed(2)}</td>
        <td>$${totalProducto.toFixed(2)}</td>
      </tr>
    `;
  });

  const impuesto = subtotal * 0.1;
  const totalFinal = subtotal + impuesto;

  html += `
      </tbody>
    </table>
    <p>Subtotal: $${subtotal.toFixed(2)}</p>
    <p>IVA (10%): $${impuesto.toFixed(2)}</p>
    <h3>Total Final: $${totalFinal.toFixed(2)}</h3>
  `;

  factura.innerHTML = html;

  document.getElementById("factura").classList.remove("oculto");
  document.getElementById("carrito").classList.add("oculto");
  document.getElementById("productos").classList.add("oculto");
}

document.getElementById("seguir-comprando").addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
  mostrarProductos();

  document.getElementById("factura").classList.add("oculto");
  document.getElementById("carrito").classList.remove("oculto");
  document.getElementById("productos").classList.remove("oculto");
});

mostrarProductos();

