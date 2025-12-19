// const express = require("express");
// const router = express.Router();
// const controller = require("../../Controller/controllerEmployee/controllerEmployee");

// router.get("/view", controller.getEmployees);
// router.post("/post", controller.addEmployee);
// router.put("/:employee_id", controller.updateEmployee);
// router.delete("/:employee_id", controller.deleteEmployee);

// module.exports = router;

const express = require("express");
const router = express.Router();
const controller = require("../../Controller/controllerEmployee/controllerEmployee");

router.get("/", controller.getTodos);
router.post("/", controller.addTodo);
router.put("/:id", controller.updateTodo);
router.delete("/:id", controller.deleteTodo);
router.delete("/done/all", controller.deleteDone);
router.delete("/all", controller.deleteAll);

module.exports = router;
