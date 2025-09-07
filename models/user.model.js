const mongoose  =  require('mongoose');

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    contactno:{
        type:String,
        required:true
    },
    password:{
        type:String
    }
});

const user = mongoose.model('users',userSchema);
module.exports = user;