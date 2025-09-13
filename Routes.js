const express = require('express');
const router = express.Router();
const User = require('./user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const secret = 'thisismyyoutchanelvikash'
router.get('/', (req, res) => {
    res.send('Hello World!')
});
// signup user
router.post('/createUser', async (req, res) => {


    const salt = await bcrypt.genSalt(10);
    console.log(salt, req.body.password)
    const secpass = await bcrypt.hashSync(req.body.password, salt)
    try {
        await User.User.create({
            name: req.body.fullname,
            email: req.body.email,
            password: secpass,
            confirmpassword: req.body.confirmpassword,
            contactno: req.body.contactno
        });
        await res.json({ status: true })
    } catch (error) {

        res.status(400).json({ status: false, 'error': error.massage })

    }
});

// login user
router.post('/loginUser', async (req, res) => {
    let email = req.body.email
    try {
        const response = await User.User.findOne({ 'email': email });

        console.log(response)
        const bcomp = await bcrypt.compare(req.body.password, response.password)

        const authToken = await jwt.sign({
            data: response.id
        }, secret, { expiresIn: 60 * 60 });

        if (response.email === req.body.email && bcomp)
            return res.json({ status: true, authToken: authToken })
        else return res.status(400).json({ status: false, massage: "Invalid credential!" })
    } catch (error) {

        res.status(400).json({ status: false, error: error })

    }
});

// get foodItems and foodCategory
router.get('/foodData', async (req, res) => {
    try {
        const fooddata = await User.foodData.find().toArray(async (error, data) => {
            if (error) console.log(error);
            return data
        })
        const foodcategory = await User.foodCategory.find().toArray(async (error, data) => {
            if (error) console.log(error);
            return data
        })

        res.send(
            {
                status: true,
                data: {
                    fooddata: fooddata,
                    foodcategory: foodcategory
                }
            }
        )

    } catch (error) {

    }
})


module.exports = router;