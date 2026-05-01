const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root@278",
  database: "bookstore"
});

db.connect((err) => {
  if (err) {
    console.log(" DB Failed:", err);
  } else {
    console.log(" MySQL Connected!");
  }
});

module.exports = db;