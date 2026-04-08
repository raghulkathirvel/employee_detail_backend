const userModel = require("../models/userModel.js");

exports.getEmployeeDetails = (req, res) => {
    userModel.getAllEmployees((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        return res.json(results);
    });
};

exports.addEmployee = (req, res) => {
    const data = req.body;

    if (!data.name || data.name.trim() === "") {
        return res.status(400).json({ error: "Name is required" });
    }

    if (!data.department || data.department.trim() === "") {
        return res.status(400).json({ error: "Department is required" });
    }

    if (!data.email_id || data.email_id.trim() === "") {
        return res.status(400).json({ error: "Email is required" });
    }


    if (!data.phone_number || !/^[0-9]{10}$/.test(data.phone_number)) {
        return res.status(400).json({ error: "Phone number must be 10 digits" });
    }

    userModel.addEmployee(data, (err, result) => {
        if (err) {

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(400).json({ error: "Email already exists" });
            }

            return res.status(500).json({ error: err.message });
        }

        return res.status(201).json({
            message: "Employee added successfully",
            employee_id: result.insertId
        });
    });
};

exports.updateEmployee = (req, res) => {
    const id = req.params.id;
    const data = req.body;

    userModel.updateEmployee(id, data, (err) => {
        if (err) return res.status(500).json({ error: err.message });

        return res.json({ message: "Employee updated successfully" });
    });
};