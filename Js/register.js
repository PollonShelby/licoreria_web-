
const formulario = document.getElementById('form-registro');

formulario.addEventListener('submit', async (evento) => {
  
    evento.preventDefault();


    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;

    try {

        const respuesta = await fetch('/registro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, correo, contrasena })
        });

       
        const mensajeDelServidor = await respuesta.text();
        alert(mensajeDelServidor); 

    
        if (respuesta.ok) {
            window.location.href = '/login';
        }

    } catch (error) {
        console.error('Error de conexión:', error);
        alert('Error al conectar con el servidor.');
    }
});