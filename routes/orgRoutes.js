const router = require("express").Router();
const org = require("../controllers/orgController");

router.get("/", org.getOrganizations);
router.get("/branches/:orgId", org.getBranchesByOrg);
router.get("/departments/:branchId", org.getDepartmentsByBranch);

module.exports = router;