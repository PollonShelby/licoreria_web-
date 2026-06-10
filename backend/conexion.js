const mysql = require('mysql2/promise'); 
const pool = mysql.createPool({
  host: 'localhost',              
  user: 'root',                   
  password: 'Marcelo12*', 
  database: 'licoreria_turcazo',       
  port: 3306,                     
  waitForConnections: true,
  connectionLimit: 5              
});

module.exports = pool;


