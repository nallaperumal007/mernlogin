const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER API
router.post("/register", async (req, res) => {
  const {
    full_name,
    email,
    dob,
    password,
    confirmPassword,
    location,
    qualification,
  } = req.body;

  if (password !== confirmPassword)
    return res.status(400).json({ msg: "Passwords do not match" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `INSERT INTO users(full_name, email, dob, password, location, qualification) VALUES (?,?,?,?,?,?)`;

  db.query(
    sql,
    [full_name, email, dob, hashedPassword, location, qualification],
    (err) => {
      if (err)
        return res.status(500).json({ msg: "User already exists or DB error" });

      res.json({ msg: "Registration Successful" });
    }
  );
});

// LOGIN API
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err || result.length === 0)
        return res.status(400).json({ msg: "Invalid Email or Password" });

      const user = result[0];

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(400).json({ msg: "Invalid Email or Password" });

      const token = jwt.sign(
        { id: user.id, is_admin: user.is_admin },
        "secret123",
        { expiresIn: "1d" }
      );

      res.json({
        msg: "Login Successful",
        token,
        is_admin: user.is_admin,
      });
    }
  );
});

module.exports = router;
