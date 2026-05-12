const { json } =  require('express')
const RegisterSchema = require('../schema/RegisterSchema')
const mailer = require('../util/mailer')


const getUserData = (req,res) => {
    RegisterSchema.find().populate('role').exec((err, data)=>{
        if(err){
            res.status(404).json({
                message:"error in fetching user"
            })
        }
        else{
            res.status(200).json({
                message:"data fetched successfully",
                data:data
            })
        }
    })
}

const regiUser = (req, res) => {


    const regiuser = new RegisterSchema(req.body)
    regiuser.save(async(err, data) => {
        if (err) {
            res.status(500).json({
                message: "error in adding user",
            }) 
        }
        else {
            const mailres =await mailer.sendMail(req.body.email,"Welcome to our website","Welcome to our website")
            console.log(mailres)
            if(mailres){
                res.status(201).json({
                    message:"user added successfully",
                    data:data
                })
            }
            else{
                res.status(500).json({
                    message:"error in sending mail",
                })
            }
        }

    })



}

const loginUser = (req, res) => {

    var email = req.body.email
    var password = req.body.password

    if (email != undefined && password != undefined && email != "" && password != "") {
        RegisterSchema.find({ email: email, password: password }).populate('role').exec((err, data) => {

            if (err) {
                res.status(500).json({
                    message: "error while fetching user"
                })
            }
            else {
                if (data != undefined && data != null && data.length > 0) {
                    res.status(200).json({
                        message: "Login Successful",
                        data: data

                    })
                }
                else {
                    res.status(404).json({
                        message: "Login Failed"
                    })
                }
            }
        })
    }
    else{
        res.status(403).json({
            message:"Email & Password are Required"
        })
    }
}

const deleteUser = (req, res) => {
    const id = req.params.id
    RegisterSchema.findByIdAndDelete(id, (err, data) => {
        if (err) {
            res.status(403).json({
                message: "error in deleting user",
            })
        }
        else {
            res.status(203).json({
                message: "user deleted successfully",
                data: data
            })
        }
    })
}

const getUserDataWithRole = (req, res) => {

    RegisterSchema.find().populate('role').exec((err, users) => {
        if (err) {
            res.status(500).json({
                message: "Error in getting users",
                err: err
            })
        }
        else {
            if (users != null || users != undefined || users.length != 0) {
                res.status(200).json({
                    message: "Users fetched successfully",
                    users: users
                })
            }
            else {
                res.status(404).json({
                    message: "Users not found",
                })
            }

        }
    })

}

const getUserById = (req,res)=>{

    var id = req.params.id

    RegisterSchema.findById(id).populate('role').exec((err, data)=>{
        if(err){
            res.status(404).json({
                message:"error in fetching data"  
            })
        }
        else{
            res.status(200).json({
                message:"data fetched successfully",
                data:data
            })
        }
    })
    

}


module.exports={
    getUserData,
    regiUser,
    loginUser,
    deleteUser,
    getUserDataWithRole,
    getUserById
}