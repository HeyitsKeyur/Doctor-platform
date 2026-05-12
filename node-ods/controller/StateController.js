const { json } =  require('express')
const StateSchema = require('../schema/StateSchema')


const getStateData = (req,res) => {
    StateSchema.find((err,data)=>{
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

const addState = (req, res) => {


    const addState = new StateSchema(req.body)
    addState.save((err, data) => {
        if (err) {
            res.status(500).json({
                message: "error in adding user",
            })
        }
        else {
            res.status(201).json({
                message: "State added successfully",
                data: data
            })
        }                                                       

    })



}


const updateState = (req,res)=>{

    const id = req.params.id

    StateSchema.findByIdAndUpdate(id,req.body,(err,success)=>{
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
   getStateData,
   addState,
   updateState,
   
}