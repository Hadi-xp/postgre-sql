const express = require("express");
const { pool } = require("./DB");
const userRouter = express.Router();

userRouter.post('/register',async (req,res)=>{
    try {
        const {name,age} = req.body;
        // Check required fields
        if (!name || !age) {
            return res.status(400).json({
                message: 'Full name and email are required'
            });
        }
        const result = await pool.query(
            `
            INSERT INTO users (name, age)
             VALUES ($1, $2)
             RETURNING  name,age`,
            [name,age]
        )
        res.status(201).json({
            message:'user created',
            user:result.rows[0]
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Internal server error',
        });
    }
})

userRouter.get('/users',async (req,res)=>{
    try {
        const result = await pool.query(
            `
            SELECT * FROM users`
        )
        res.status(200).json({
            message:'all users',
            users:result.rows
        })
    } catch (error) {
        
    }
})














module.exports = userRouter