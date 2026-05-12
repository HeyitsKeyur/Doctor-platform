const { json } =  require('express')
const CitySchema = require('../schema/CitySchema')


const getCityData = (req,res) => {
    CitySchema.find().populate('stateid').exec((err,data)=>{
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
 
const addCity = (req, res) => {


    const addCity = new CitySchema(req.body)
    addCity.save((err, data) => {
        if (err) {
            res.status(500).json({
                message: "error in adding user",
            })
        }
        else {
            res.status(201).json({
                message: "City added successfully",
                data: data
            })
        }                                                       

    })



}


const updateCity = (req,res)=>{

    const id = req.params.id

    CitySchema.findByIdAndUpdate(id,req.body,(err,success)=>{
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







module.exports={
   getCityData,
   addCity,
   updateCity,
   
   
}