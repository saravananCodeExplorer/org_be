const db = require("../config/db");

exports.getOrganizations = async (req, res) => {
  const [rows] = await db.query("SELECT * FROM organizations");
  res.json(rows);
};

exports.getBranchesByOrg = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM branches WHERE org_id = ?",
    [req.params.orgId]
  );
  res.json(rows);
};

exports.getDepartmentsByBranch = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM departments WHERE branch_id = ?",
    [req.params.branchId]
  );
  res.json(rows);
};