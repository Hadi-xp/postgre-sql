const {Pool} = require('pg');
const pool = new Pool({
    user:'postgres',
    password:'hadibahadori1381',
    host:'localhost',
    port:5432,
    database:'express-pg'   
})
const connectDB = async () => {
    try {
        const result = await pool.query('SELECT NOW()');

        console.log('PostgreSQL Connected Successfully!');
        console.log(result.rows[0]);

    } catch (error) {
        console.error('Database Connection Failed:', error.message);
        process.exit(1);
    }
};

module.exports = {
    pool,
    connectDB
};