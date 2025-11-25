const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/authMiddleware");

router.get("/users", auth, (req, res) => {
  if (req.user.is_admin !== 1) {
    return res.status(403).json({ msg: "Access Denied: Admin Only" });
  }

  db.query(
    "SELECT full_name, email, dob, location, qualification, created_at FROM users",
    (err, rows) => {
      if (err) return res.status(500).json({ msg: "DB Error" });
      res.json(rows);
    }
  );
});

module.exports = router;
