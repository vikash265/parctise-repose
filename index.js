const express = require('express');
const app = express()
const CORS = require('cors');
const PORT  = 5000;
const dbConnect = require('./config/db.config');
const router = require('./Routes/Route');
dbConnect();
const corsOptions = {
    origin:'http://localhost:5173',
    methods:'GET,POST,DELETE,PUT',
    allowedHeaders:['Content-Type','Authorization'],
    credentials:true
}

app.use(express.json());
app.use(CORS(corsOptions));

app.use('/api',router)
// app.get('/home',(req,res)=>{
//     res.json({status:"ok",data:'null'})
// })






app.listen(PORT,()=>{
    console.log(`app is running on port ${PORT}`)
})