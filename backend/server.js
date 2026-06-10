const express = require('express');
const pool = require('./conexion'); // Tu conexión a MySQL
const path = require('path');

const app = express();

// ==========================================
// 1. CONFIGURACIONES BÁSICAS
// ==========================================
// Permite que el servidor entienda los datos que vienen de los formularios
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Le dice a Express dónde buscar los CSS y JS (busca en la carpeta raíz)
app.use(express.static(__dirname));
app.use(express.static(path.join(__dirname, '../')));


// ==========================================
// 2. RUTAS DE VISTAS (Mostrar los HTML)
// ==========================================
// Ruta de prueba para saber si el servidor responde
app.get('/ping', (req, res) => {
    res.send('El servidor está vivo y respondiendo.');
});

// Ruta para mostrar la pantalla de Login
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../login.html'));
});

// Ruta para mostrar la pantalla de Registro
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, '../register.html'));
});


// ==========================================
// 3. RUTAS DE BASE DE DATOS (Recibir/Enviar datos)
// ==========================================
// Guardar un nuevo usuario en la base de datos
app.post('/registro', async (req, res) => {
    const { nombre, correo, contrasena } = req.body;
    try {
        const sql = 'INSERT INTO Usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)';
        await pool.query(sql, [nombre, correo, contrasena]);
        res.send('¡Registro exitoso! Ya puedes iniciar sesión.');
    } catch (error) {
        console.error('Error al registrar:', error);
        res.status(500).send('Error al guardar el usuario o el correo ya existe.');
    }
});

app.post('/login', async (req, res) => {
    const { correo, contrasena } = req.body;
    try {
        const sql = 'SELECT * FROM Usuarios WHERE correo = ? AND contrasena = ?';
        const [filas] = await pool.query(sql, [correo, contrasena]);
        
        console.log("Resultado de la consulta SQL:", filas); 

        if (filas.length > 0) {
            // 👇 Aquí agregas el rol en la respuesta
            res.json({ 
                exito: true, 
                nombre: filas[0].nombre, 
                rol: filas[0].rol 
            });
        } else {
            console.log("No se encontró coincidencia para:", correo);
            res.json({ exito: false, mensaje: 'Correo o contraseña incorrectos' });
        }
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ exito: false, mensaje: 'Error interno' });
    }
});


// ==========================================
// 4. ARRANQUE DEL SERVIDOR
// ==========================================
const PORT = 3010;
const server = app.listen(PORT, () => {
    console.log(`✅ Servidor EXPRESS corriendo perfectamente en http://localhost:${PORT}`);
});

// Captura de errores silenciosos para que el servidor no se apague de golpe
server.on('error', (error) => {
    console.error('💥 ERROR DEL SERVIDOR:', error);
});


// Middleware para verificar rol
function verificarAdmin(req, res, next) {
  if (req.user && req.user.rol === "admin") {
    next();
  } else {
    res.status(403).json({ error: "Acceso denegado" });
  }
}

// Ruta para agregar categoría
app.post("/categorias", verificarAdmin, (req, res) => {
  const { nombre_categoria } = req.body;
  db.query("INSERT INTO categorias (nombre_categoria) VALUES (?)", [nombre_categoria], (err) => {
    if (err) return res.status(500).json({ error: "Error al crear categoría" });
    res.json({ exito: true });
  });
});

// Ruta para agregar producto
app.post("/productos", verificarAdmin, (req, res) => {
  const { nombre_producto, id_categoria, precio, stock } = req.body;
  db.query(
    "INSERT INTO productos (nombre_producto, id_categoria, precio, stock) VALUES (?, ?, ?, ?)",
    [nombre_producto, id_categoria, precio, stock],
    (err) => {
      if (err) return res.status(500).json({ error: "Error al crear producto" });
      res.json({ exito: true });
    }
  );
});
