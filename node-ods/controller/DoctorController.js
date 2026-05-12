const { json } =  require('express')
const DoctorSchema = require('../schema/DoctorSchema')

// find({user_id:req})
const getDoctorData = (req,res) => {
    //DoctorSchema.find({lat:req.body.lat,long:req.body.long}).populate('userId').populate('profile_pic').exec((err,data)=>{
    DoctorSchema.find().populate('userId').populate('profile_pic').exec((err,data)=>{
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

const addDoctor = (req, res) => {


    const addDoctor = new DoctorSchema(req.body)
    addDoctor.save((err, data) => {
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

const deleteDoctor = (req, res) => {
    const id = req.params.id
    DoctorSchema.findByIdAndDelete(id, (err, data) => {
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

const updateDoctor = (req,res)=>{

    const id = req.params.id

    // const user = new userSchema(req.body)
    // user.fi
    DoctorSchema.findByIdAndUpdate(id,req.body,(err,success)=>{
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

const getDoctorById = (req,res)=>{

    var id = req.params.id

    DoctorSchema.findById(id).populate('userId').populate('profile_pic').exec((err,data)=>{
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

const getDoctorDataByLoc = (req,res) => {
    DoctorSchema.find({lat:req.body.lat,long:req.body.long}).populate('userId').populate('profile_pic').exec((err,data)=>{
    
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




module.exports={
    getDoctorData,
    addDoctor,
    deleteDoctor,
    getDoctorById,
    updateDoctor,
    getDoctorDataByLoc
    
}