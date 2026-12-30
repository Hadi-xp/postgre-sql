const express = require('express')
const { connectDB } = require('./DB')
const app = express();
app.use(express.json());

const userRoute = require('./userRoute');
app.use('/users',userRoute);



const startServer = async () => {
    await connectDB();

    app.listen(5000, () => {
        console.log('Server running on port 5000');
    });
};

startServer();