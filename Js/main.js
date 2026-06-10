document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. FUNCIONALIDAD DEL CARRITO (Botón Agregar)
    // ==========================================
    let contador = 0;
    const contadorElemento = document.getElementById('contador-carrito');
    const botonesAgregar = document.querySelectorAll('.btn-comprar');

    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', () => {
            contador++; 
            if(contadorElemento) contadorElemento.innerText = contador; 
            
            const textoOriginal = boton.innerText;
            boton.innerText = "¡Agregado! ✔️";
            boton.style.backgroundColor = "#28a745"; 
            boton.style.color = "white";
            boton.style.borderColor = "#28a745";

            setTimeout(() => {
                boton.innerText = textoOriginal;
                boton.style.backgroundColor = "transparent";
                boton.style.color = "#800020";
                boton.style.borderColor = "#800020";
            }, 1500);
        });
    });

    // ==========================================
    // 2. BUSCADOR GLOBAL
    // ==========================================
    const baseDeDatos = [
        { nombre: "triple berry", url: "index.html" },
        { nombre: "cerveza clasica", url: "cervezas.html" },
        { nombre: "cerveza boreal", url: "cervezas.html" },
        { nombre: "toña", url: "cervezas.html" },
        { nombre: "victoria", url: "cervezas.html" },
        { nombre: "flor de caña", url: "ron.html" },
        { nombre: "bacardi", url: "ron.html" },
        { nombre: "joyita", url: "index.html" } 
    ];

    const inputBuscador = document.getElementById('input-buscador');
    const btnBuscar = document.getElementById('btn-buscar');

    function buscarEnTodoElSitio() {
        if(!inputBuscador) return;
        const textoBuscado = inputBuscador.value.toLowerCase().trim();
        
        if (textoBuscado === "") {
            alert("Por favor, escribe un licor para buscar.");
            return; 
        }

        const productoEncontrado = baseDeDatos.find(producto => 
            producto.nombre.includes(textoBuscado)
        );

        if (productoEncontrado) {
            window.location.href = productoEncontrado.url;
        } else {
            alert("No encontramos '" + textoBuscado + "' en nuestro catálogo. ¡Intenta con otra marca!");
        }
    }

    if(btnBuscar) {
        btnBuscar.addEventListener('click', buscarEnTodoElSitio);
    }

    if(inputBuscador) {
        inputBuscador.addEventListener('keyup', (evento) => {
            if(evento.key === 'Enter') {
                buscarEnTodoElSitio();
            }
        });
    }

    // ==========================================
    // 3. SIMULAR LA COMPRA (CARRITO)
    // ==========================================
    const iconoCarrito = document.getElementById('abrir-carrito');
    if(iconoCarrito) {
        iconoCarrito.addEventListener('click', () => {
            if (contador === 0) {
                alert("Tu carrito está vacío. ¡Agrega unas cervecitas primero!");
            } else {
                const confirmar = confirm(`Tienes ${contador} productos en el carrito. ¿Deseas proceder con la compra?`);
                if (confirmar) {
                    alert("¡Compra realizada con éxito! Gracias por elegir El Turcazo.");
                    contador = 0; 
                    if(contadorElemento) contadorElemento.innerText = contador;
                }
            }
        });
    }

    // ==========================================
    // 4. SESIÓN DEL USUARIO
    // ==========================================
    const nombre = localStorage.getItem('nombreUsuario');
    const rol = localStorage.getItem('rolUsuario');
    const authBlock = document.getElementById('auth-block');   // bloque login/registro
    const perfilBlock = document.getElementById('perfil-block'); // bloque saludo/logout
    const saludo = document.getElementById('usuario-saludo');
    const btnLogout = document.getElementById('btn-logout');

    if (nombre) {
        if (authBlock) authBlock.style.display = "none";
        if (perfilBlock) perfilBlock.style.display = "flex";
        if (saludo) saludo.textContent = "👤 Hola, " + nombre;

        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                localStorage.removeItem('usuarioLogueado');
                localStorage.removeItem('nombreUsuario');
                localStorage.removeItem('rolUsuario');
                window.location.href = 'login.html';
            });
        }
    } else {
        if (authBlock) authBlock.style.display = "flex";
        if (perfilBlock) perfilBlock.style.display = "none";
    }

    // ==========================================
    // 5. PANEL ADMIN (solo si rol = admin)
    // ==========================================
    const adminPanel = document.getElementById("admin-panel");
    if (rol === "admin" && adminPanel) {
        adminPanel.style.display = "block";
    }

    // Manejo de categorías
    const formCategoria = document.getElementById("form-categoria");
    if (formCategoria) {
        formCategoria.addEventListener("submit", async (e) => {
            e.preventDefault();
            const nombreCat = document.getElementById("nombre-categoria").value;
            await fetch("/categorias", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre_categoria: nombreCat })
            });
            alert("Categoría agregada");
        });
    }

    // Manejo de productos
    const formProducto = document.getElementById("form-producto");
    if (formProducto) {
        formProducto.addEventListener("submit", async (e) => {
            e.preventDefault();
            const nombreProd = document.getElementById("nombre-producto").value;
            const categoriaProd = document.getElementById("categoria-producto").value;
            const precioProd = document.getElementById("precio-producto").value;
            const stockProd = document.getElementById("stock-producto").value;

            await fetch("/productos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre_producto: nombreProd,
                    id_categoria: categoriaProd,
                    precio: precioProd,
                    stock: stockProd
                })
            });
            alert("Producto agregado");
        });
    }
});
