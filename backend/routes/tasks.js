const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET all tasks
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM tasks ORDER BY id ASC");
  res.json(result.rows);
});

// ADD task
router.post("/", async (req, res) => {
  const { title } = req.body;

  const result = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
    [title]
  );

  res.json(result.rows[0]);
});

// DELETE task
router.delete("/:id", async (req, res) => {
  await pool.query("DELETE FROM tasks WHERE id=$1", [req.params.id]);
  res.json({ message: "deleted" });
});

module.exports = router;