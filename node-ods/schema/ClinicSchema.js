const mongoose = require('mongoose')
const Schema = mongoose.Schema

const ClinicSchema = new Schema({
    name:{
        type:String
    },
    timing : {
        type:String
    },
    address:{
        type:String
    },
    phoneno:{
        type:Number
    },
    rating:{
        type:Number
    },
    about:{
        type:String
    },
    city:{
        type:Schema.Types.ObjectId,
        ref:'city'
    },
    state:{
        type:Schema.Types.ObjectId,
        ref:'state'
    },
    pincode:{
        type:Number
    }
})

module.exports=mongoose.model('clinic',ClinicSchema)