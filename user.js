const mongoose = require('mongoose');
const { Schema } = mongoose;
const userSchema = new Schema({
    name: String,
    email: String,
    password: String,
    gender: String,
    date: { type: Date, default: Date.now },
});

const User = {
    User: mongoose.model('Users', userSchema),
    foodData: mongoose.connection.collection('fooditems'),
    foodCategory: mongoose.connection.collection('foodCategory'),
}
module.exports = User;