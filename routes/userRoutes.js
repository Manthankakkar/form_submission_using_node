const express = require("express");
const router = express.Router();
const { createUser, updateUser, deleteUser } = require("../controllers/userController");

router.post("/", createUser); // Insert user
router.put("/:id", updateUser); // Update user
router.delete("/:id", deleteUser); // Delete user

module.exports = router;
