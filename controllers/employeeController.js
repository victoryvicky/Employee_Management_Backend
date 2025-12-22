// import db from "../config/db.js";
// // --------------------------------------------------
// // ADD EMPLOYEE
// // --------------------------------------------------
// export const addEmployee = (req, res) => {
//     try {
//         const {
//             employee_name,
//             employee_id,
//             department,
//             designation,
//             project,
//             type,
//             status
//         } = req.body;

//         const profileImage = req.file ? req.file.filename : null;

//         const query = `
//             INSERT INTO employees
//             (employee_name, employee_id, department, designation, project, type, status, profileImage)
//             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//         `;

//         db.query(
//             query,
//             [
//                 employee_name,
//                 employee_id,
//                 department,
//                 designation,
//                 project,
//                 type,
//                 status,
//                 profileImage
//             ],
//             (err, result) => {
//                 if (err) return res.status(500).json({ error: err.message });

//                 res.json({
//                     message: "Employee added successfully",
//                     id: result.insertId
//                 });
//             }
//         );
//     } catch (err) {
//         console.error("Error:", err);
//         res.status(500).json({ error: err.message });
//     }
// };


// // --------------------------------------------------
// // GET ALL EMPLOYEES
// // --------------------------------------------------
// export const getEmployees = (req, res) => {
//     const query = "SELECT * FROM employees ORDER BY id DESC";

//     db.query(query, (err, result) => {
//         if (err) return res.status(500).json({ error: err.message });
//         res.json(result);
//     });
// };


// // --------------------------------------------------
// // ⭐ NEW — GET EMPLOYEE BY ID (Needed for ViewEmployee.jsx)
// // --------------------------------------------------
// export const getEmployeeById = (req, res) => {
//     const { id } = req.params;

//     const query = "SELECT * FROM employees WHERE id = ?";

//     db.query(query, [id], (err, result) => {
//         if (err) return res.status(500).json({ error: err.message });

//         if (result.length === 0) {
//             return res.status(404).json({ message: "Employee not found" });
//         }

//         res.json(result);
//     });
// };


// // --------------------------------------------------
// // DELETE EMPLOYEE
// // --------------------------------------------------
// export const deleteEmployee = (req, res) => {
//     const { id } = req.params;

//     const query = "DELETE FROM employees WHERE id = ?";

//     db.query(query, [id], (err, result) => {
//         if (err) return res.status(500).json({ error: err.message });

//         if (result.affectedRows === 0)
//             return res.status(404).json({ message: "Employee not found" });

//         res.json({ message: "Employee deleted successfully" });
//     });
// };


// // --------------------------------------------------
// // UPDATE EMPLOYEE
// // --------------------------------------------------
// export const updateEmployee = (req, res) => {
//     const { id } = req.params;

//     const {
//         employee_name,
//         employee_id,
//         department,
//         designation,
//         project,
//         type,
//         status
//     } = req.body;

//     const profileImage = req.file ? req.file.filename : null;

//     let query = `
//         UPDATE employees SET
//             employee_name = ?, 
//             employee_id = ?, 
//             department = ?, 
//             designation = ?, 
//             project = ?, 
//             type = ?, 
//             status = ?
//     `;

//     const params = [
//         employee_name,
//         employee_id,
//         department,
//         designation,
//         project,
//         type,
//         status
//     ];

//     if (profileImage) {
//         query += ", profileImage = ?";
//         params.push(profileImage);
//     }

//     query += " WHERE id = ?";
//     params.push(id);

//     db.query(query, params, (err, result) => {
//         if (err) return res.status(500).json({ error: err.message });

//         if (result.affectedRows === 0)
//             return res.status(404).json({ message: "Employee not found" });

//         res.json({ message: "Employee updated successfully" });
//     });
// };



import Employee from "../models/Employee.js";

// --------------------------------------------------
// ADD EMPLOYEE
// --------------------------------------------------
export const addEmployee = async (req, res) => {
  try {
    const {
      employee_name,
      employee_id,
      department,
      designation,
      project,
      type,
      status
    } = req.body;

    const profileImage = req.file ? req.file.filename : null;

    const newEmployee = new Employee({
      employee_name,
      employee_id,
      department,
      designation,
      project,
      type,
      status,
      profileImage
    });

    const savedEmployee = await newEmployee.save();

    res.status(201).json({
      message: "Employee added successfully",
      id: savedEmployee.id
    });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// --------------------------------------------------
// GET ALL EMPLOYEES
// --------------------------------------------------
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ id: -1 });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --------------------------------------------------
// GET EMPLOYEE BY ID
// --------------------------------------------------
export const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findOne({ id: Number(id) });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --------------------------------------------------
// DELETE EMPLOYEE
// --------------------------------------------------
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findOneAndDelete({ id: Number(id) });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --------------------------------------------------
// UPDATE EMPLOYEE
// --------------------------------------------------
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      employee_name,
      employee_id,
      department,
      designation,
      project,
      type,
      status
    } = req.body;

    const updateData = {
      employee_name,
      employee_id,
      department,
      designation,
      project,
      type,
      status
    };

    if (req.file) {
      updateData.profileImage = req.file.filename;
    }

    const updatedEmployee = await Employee.findOneAndUpdate(
      { id: Number(id) },
      updateData,
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee updated successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
