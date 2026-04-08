const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController.js");

router.get("/", userController.getEmployeeDetails);
router.post("/", userController.addEmployee);
router.put("/:id", userController.updateEmployee);

module.exports = router;