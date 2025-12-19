// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// const employeeRoutes = require("./Routes/employeeRoutes/employeeRoutes");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// app.use("/employees", employeeRoutes);

// app.listen(5500, () => {
//   console.log("Backend running on port 5000");
// });

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/todos", require("./Routes/employeeRoutes/employeeRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
