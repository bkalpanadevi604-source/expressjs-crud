const mysql =require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_host,
    user: process.env.DB_user,
    password: process.env.DB_password,
    database: process.env.DB_name,
    port: process.env.DB_port
});

module.exports = pool;
