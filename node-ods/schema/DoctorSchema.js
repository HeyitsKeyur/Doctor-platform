const mongoose=require('mongoose')
const Schema = mongoose.Schema

const DoctorSchema = new Schema({
    profile_pic:{
        type:Schema.Types.ObjectId,
        ref:'FileUpload'
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:'register'
    },
    qualification:{
        type:String
    },
    specialization:{
        type:String
    },
    experience:{
        type:Number
    },
    phonono:{
        type:Number 
    },
    about:{
        type:String
    },

})

module.exports = mongoose.model('doctor',DoctorSchema)
