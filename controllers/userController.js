const db = require("../db/connection");
const { logOperation } = require("../utils/logger.js/index.js");
const { handleError } = require("../utils/handleError.js");

// Create user
function createUser(req, res) {
    const { name, email } = req.body;
    const sql = "INSERT INTO Users (name, email) VALUES (?, ?)";
    db.query(sql, [name, email], (err, result) => {
        if (err) return handleError(res, err, "Failed to create user");
        logOperation(`Inserted user: ${name} (${email}), ID: ${result.insertId}`);
        res.status(201).json({ id: result.insertId, name, email });
    });
}

// Update user
function updateUser(req, res) {
    const { id } = req.params;
    const { name, email } = req.body;
    const sql = "UPDATE Users SET name = ?, email = ? WHERE id = ?";
    db.query(sql, [name, email, id], (err, result) => {
        if (err) return handleError(res, err, "Failed to update user");
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        logOperation(`Updated user ID ${id} to: ${name} (${email})`);
        res.json({ id, name, email });
    });
}

// Delete user
function deleteUser(req, res) {
    const { id } = req.params;
    const sql = "DELETE FROM Users WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return handleError(res, err, "Failed to delete user");
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        logOperation(`Deleted user with ID ${id}`);
        res.json({ message: "User deleted successfully" });
    });
}

module.exports = { createUser, updateUser, deleteUser };
