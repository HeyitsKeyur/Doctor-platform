const { json } =  require('express')
const AppointSchema = require('../schema/AppointmentSchema')


const getAppoint = (req,res) => {
    //DoctorSchema.find({lat:req.body.lat,long:req.body.long}).populate('userId').populate('profile_pic').exec((err,data)=>{
    AppointSchema.find({docId: req.params.id}).populate('patientId').populate('docId').populate('clinicId').exec((err,data)=>{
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

const get = (req,res) => {
    //DoctorSchema.find({lat:req.body.lat,long:req.body.long}).populate('userId').populate('profile_pic').exec((err,data)=>{
    AppointSchema.find().populate('patientId').populate('docId').populate('clinicId').exec((err,data)=>{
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

const addAppoint = (req, res) => {


    const addAppoint = new AppointSchema(req.body)
    addAppoint.save((err, data) => {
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

const deleteAppoint = (req, res) => {
    const id = req.params.id
    AppointSchema.findByIdAndDelete(id, (err, data) => {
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

const updateAppoint = (req,res)=>{

    const id = req.params.id

    // const user = new userSchema(req.body)
    // user.fi
    AppointSchema.findByIdAndUpdate(id,req.body,(err,success)=>{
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

const getAppointById = (req,res)=>{

    var id = req.params.id

    AppointSchema.findById(id).populate('patientId').populate('docId').populate('clinicId').exec((err,data)=>{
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
    getAppoint,
    addAppoint,
    deleteAppoint,
    getAppointById,
    updateAppoint,
    get

    
}