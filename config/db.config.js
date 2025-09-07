require('dotenv').config();
const mongoose  = require('mongoose');


async function dbConnect() {
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            dbName:process.env.MONGO_DB_NAME
        })
        console.log("db connected successfully ...")
    }
    catch (err){
        console.log("connection error ",err)
        process.exit(1)
    }
}

module.exports = dbConnect;