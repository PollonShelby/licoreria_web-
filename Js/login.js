// Selecciona el formulario de login
const formLogin = document.querySelector('.login-form');

formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Captura los valores de los inputs
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;

    try {
        // Envía la petición al backend
        const respuesta = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ correo, contrasena })
        });

        // Convierte la respuesta en JSON
        const data = await respuesta.json();

        if (data.exito) {
            // Guarda datos en localStorage
            localStorage.setItem('usuarioLogueado', correo);
            localStorage.setItem('nombreUsuario', data.nombre);
            localStorage.setItem('rolUsuario', data.rol);


            alert("¡Inicio de sesión exitoso! Bienvenido " + data.nombre);

            // Redirige al index
            window.location.href = 'index.html';
        } else {
            alert("Error: " + data.mensaje);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al conectar con el servidor.');
    }
});
