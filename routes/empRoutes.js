const router = require("express").Router();
const emp = require("../controllers/empController");

router.get("/", emp.getAllEmployees);
router.get("/:id", emp.getEmployeeFullDetails);

module.exports = router;