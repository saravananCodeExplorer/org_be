const db = require("../config/db");

exports.getAllEmployees = async (req, res) => {
  const [rows] = await db.query(`
    SELECT 
      e.id,
      e.first_name,
      e.last_name,
      e.email,
      e.salary,
      d.dept_name,
      r.role_name
    FROM employees e
    JOIN departments d ON e.dept_id = d.id
    JOIN roles r ON e.role_id = r.id
  `);

  res.json(rows);
};


exports.getEmployeeFullDetails = async (req, res) => {
  const empId = req.params.id;

  const [employee] = await db.query(`
    SELECT e.*, d.dept_name, r.role_name
    FROM employees e
    JOIN departments d ON e.dept_id = d.id
    JOIN roles r ON e.role_id = r.id
    WHERE e.id = ?
  `, [empId]);

  const [projects] = await db.query(
    "SELECT * FROM projects WHERE emp_id = ?",
    [empId]
  );

  const [payroll] = await db.query(
    "SELECT * FROM payroll WHERE emp_id = ?",
    [empId]
  );

  const [attendance] = await db.query(
    "SELECT * FROM attendance WHERE emp_id = ?",
    [empId]
  );

  const [leaves] = await db.query(
    "SELECT * FROM leaves WHERE emp_id = ?",
    [empId]
  );

  const [tasks] = await db.query(
    "SELECT * FROM tasks WHERE assigned_to = ?",
    [empId]
  );

  res.json({
    employee: employee[0],
    projects,
    payroll,
    attendance,
    leaves,
    tasks
  });
};