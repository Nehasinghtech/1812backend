// const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "12345",
//   database: "tudo",
// });

// db.connect((err) => {
//   if (err) {
//     console.log("DB Error:", err);
//   } else {
//     console.log("MySQL Connected");
//   }
// });

// module.exports = db;
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  port: 3306,
  password: "12345",
  database: "aws",
});

connection.connect(function (err) {
  if (err) {
    console.log("error", err.sqlMessage);
  } else {
    console.log("connected.......");
  }
});
module.exports = connection;
