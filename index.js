const express = require('express')
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
// const cookieParser = require('cookie-parser')
const port = 5000

const RoutesUrl = require('./Routes');

// CORS options to allow requests from frontend running on port 5500
const corsOptions = {
    origin: 'http://localhost:3000', // Allow only requests from this origin
    methods: 'GET,POST', // Allow only these methods
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true// Allow only these headers
};

app.use(express.json())

app.use(cors(corsOptions));


// Routes 
app.use('/api/', RoutesUrl)
mongoose.connect("mongodb://localhost/goFood").then(
    () => console.log("Connected to mongodb....."))
    .catch(err => console.error("Coudnot connected to mongodb", err))

app.listen(port, () => {
    console.log("app is running on port ", port)
})
// getcourse();