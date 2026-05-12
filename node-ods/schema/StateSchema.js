const mongoose = require('mongoose')
const Schema = mongoose.Schema

const StateSchema = new Schema({
    statename:{
        type:String
    },
    
})

module.exports=mongoose.model('state',StateSchema)