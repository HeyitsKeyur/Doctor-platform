const { json } =  require('express')
const ClinicSchema = require('../schema/ClinicSchema')

 
const getClinicData = (req,res) => {
    ClinicSchema.find().populate('city').populate('state').exec((err,data)=>{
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

const addClinic = (req, res) => {


    const addClinic = new ClinicSchema(req.body)
    addClinic.save((err, data) => {
        if (err) {
            res.status(500).json({
                message: "error in adding user",
            })
        }
        else {
            res.status(201).json({
                message: "user added successfully",
                data: data
            })
        }                                                       

    })



}

const deleteClinic = (req, res) => {
    const id = req.params.id
    ClinicSchema.findByIdAndDelete(id, (err, data) => {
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

const updateClinic = (req,res)=>{

    const id = req.params.id

    ClinicSchema.findByIdAndUpdate(id,req.body,(err,success)=>{
        if(err){
            res.status(404).json({
                message:"error in updating user",
            })
        }
        else{
            res.status(200).json({
                message:"user updated successfully",
            })
        }
    })



}

const getClinicById = (req,res)=>{

    var id = req.params.id

    ClinicSchema.findById(id,(err,data)=>{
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
   getClinicData,
   addClinic,
   deleteClinic,
   updateClinic,
   getClinicById
}