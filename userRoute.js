const express = require("express");
const { pool } = require("./DB");
const userRouter = express.Router();

userRouter.post("/register", async (req, res) => {
  try {
    const { name, age } = req.body;
    // Check required fields
    if (!name || !age) {
      return res.status(400).json({
        message: "Full name and email are required",
      });
    }
    const result = await pool.query(
      `
            INSERT INTO users (name, age)
             VALUES ($1, $2)
             RETURNING  name,age`,
      [name, age],
    );
    res.status(201).json({
      message: "user created",
      user: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

userRouter.get("/users", async (req, res) => {
  try {
    const result = await pool.query(
      `
            SELECT * FROM users ORDER BY name`,
    );
    res.status(200).json({
      message: "all users",
      users: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "interval server error",
    });
  }
});

userRouter.delete("/delete", async (req, res) => {
  try {
    const { name } = req.body;
    const result = await pool.query(
      `DELETE FROM users
     WHERE name = $1
     RETURNING *`,
      [name],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json({
      message: "user deleted",
      deletedUser: result.rows,
    });
  } catch (error) {}
});

userRouter.put("/update", async (req, res) => {
  try {
    const { name, age } = req.body;
  // Check required fields
  if (!name && age === undefined) {
    return res.status(400).json({
      message: "At least one field is required",
    });
  }
  const result = await pool.query(
    `
    UPDATE users
    SET
        name = COALESCE($1,name),
        age = COALESCE($2,age)
    WHERE name = $1
    RETURNING *
    `,
    [name,age]
  )
   return res.status(200).json({
            message: 'User updated successfully',
            user: result.rows
        });
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:'interval server err'})
  }
});

module.exports = userRouter;
