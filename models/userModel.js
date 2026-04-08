const db = require("../config/database.js");

exports.getAllEmployees = (callback) => {
    const sql = "SELECT * FROM employee_details";
    db.query(sql, callback);
};

exports.addEmployee = (data, callback) => {
    const sql = `
        INSERT INTO employee_details 
        (name, department, email_id, phone_number, totoal_task_count) 
        VALUES (?, ?, ?, ?, ?)
    `;
    db.query(sql, [
        data.name,
        data.department,
        data.email,
        data.phone_no,
        data.total_task_count || 0
    ], callback);
};

exports.updateEmployee = (id, data, callback) => {
    const sql = `
        UPDATE employee_details
        SET name = ?, department = ?, email = ?, phone_no = ?, total_task_count = ?
        WHERE employee_id = ?
    `;
    db.query(sql, [
        data.name,
        data.department,
        data.email,
        data.phone_no,
        data.total_task_count,
        id
    ], callback);
};