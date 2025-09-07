const express = require('express');
const router = express.Router();
const user = require('../models/user.model')
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken')
router.get('/getAll',async(req,resp)=>{
    const response  = await user.find();
    if(response){
        await resp.json({status:"OK",message:"success",data:response})
    }
})
router.get('/get/:id',async(req,resp)=>{
    console.log(req.params.id)
    const response  = await user.find({_id:req.params.id});
    if(response){
        await resp.json({status:"OK",message:"success",data:response})
    }
})
router.post('/signup',async(req,resp)=>{
    const {firstname,lastname,email,contactno,password} = req.body
    console.log("hello signup")
    try {
         const salt = await bcrypt.genSalt(10);
         console.log(salt, req.body.password)
         const secpass = await bcrypt.hashSync(req.body.password, salt)
         const response = await user.create({
            name:firstname+" "+ lastname,
            email:email,
            contactno:contactno,
            password:secpass,
            confirmpass:password
        })
        await resp.json({
        status:200,
        message:"Success",
        data:response
    })
        console.log("respone",response)
    } catch (error) {
        console.log(error)
    }
    console.log("reqbody",req.body)
    
})

router.post('/login',async(req,resp)=>{
    try {
        const email = req.body.email
        const userData = await user.findOne({email:email})
                console.log("login",userData._id)

        const bcomp = await bcrypt.compare(req.body.password, userData.password)
                

        if(bcomp){
            const authToken = await jwt.sign({data:userData},
                process.env.SECRET,{expiresIn:60*60}
            )
            console.log("login3",bcomp,authToken)
            resp.json({
                status:"OK",message:"success",Token:authToken
            })
        }
        else{
            resp.json({status:"failed",message:"Credential doesnot matching.."})
        }
    } catch (error) {
        
    }
})
module.exports = router;