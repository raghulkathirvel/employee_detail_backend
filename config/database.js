const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Raghul@6011",
    database: "sql_employe",
});

db.connect((err) => {
    if (err) {
        console.log("DB connection error:", err);
        return;
    }
    console.log("MySQL Connected Successfully!");
});

module.exports = db;