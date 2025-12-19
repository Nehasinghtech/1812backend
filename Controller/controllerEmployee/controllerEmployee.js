// const connection = require("../../Model/dbconnect");

// // GET all employees
// exports.getEmployees = (req, res) => {
//   db.query("SELECT * FROM employees", (err, result) => {
//     if (err) return res.status(500).send(err);
//     res.send(result);
//   });
// };

// exports.addEmployee = (req, res) => {
//   const { employee_name, email, phone, department } = req.body;

//   const sql =
//     "INSERT INTO employees (employee_name, email, phone, department) VALUES (?, ?, ?, ?)";

//   db.query(sql, [employee_name, email, phone, department], (err) => {
//     if (err) return res.status(500).send(err);
//     res.send({ message: "Employee Added Successfully" });
//   });
// };

// // UPDATE employee
// exports.updateEmployee = (req, res) => {
//   const { id } = req.params;
//   const { employee_name, email, phone, department } = req.body;

//   const sql =
//     "UPDATE employees SET employee_name=?, email=?, phone=?, department=? WHERE employee_id=?";

//   db.query(sql, [employee_name, email, phone, department, id], (err) => {
//     if (err) return res.status(500).send(err);
//     res.send({ message: "Employee Updated" });
//   });
// };

// // DELETE employee
// exports.deleteEmployee = (req, res) => {
//   const { id } = req.params;

//   db.query("DELETE FROM employees WHERE employee_id=?", [id], (err) => {
//     if (err) return res.status(500).send(err);
//     res.send({ message: "Employee Deleted" });
//   });
// };

const connection = require("../../Model/dbconnect");

// GET
exports.getTodos = (req, res) => {
  connection.query("SELECT * FROM todos", (err, data) => {
    if (err) return res.send(err);
    res.send(data);
  });
};

// POST
exports.addTodo = (req, res) => {
  const { title } = req.body;
  connection.query("INSERT INTO todos (title) VALUES (?)", [title], () => {
    res.send({ message: "Todo added" });
  });
};

// UPDATE
exports.updateTodo = (req, res) => {
  const { id } = req.params;
  const { is_done } = req.body;
  connection.query("UPDATE todos SET is_done=? WHERE id=?", [is_done, id], () =>
    res.send({ message: "Updated" })
  );
};

// DELETE ONE
exports.deleteTodo = (req, res) => {
  connection.query("DELETE FROM todos WHERE id=?", [req.params.id], () =>
    res.send({ message: "Deleted" })
  );
};

// DELETE DONE
exports.deleteDone = (req, res) => {
  connection.query("DELETE FROM todos WHERE is_done=1", () =>
    res.send({ message: "Done deleted" })
  );
};

// DELETE ALL
exports.deleteAll = (req, res) => {
  connection.query("DELETE FROM todos", () =>
    res.send({ message: "All deleted" })
  );
};
