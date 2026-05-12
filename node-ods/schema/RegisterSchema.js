const mongoose = require('mongoose')
const Schema = mongoose.Schema

const RegisterSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number
    },
    gender: {
        type: String
    },
    password: {
        type: String
    },
    role: {
        type: Schema.Types.ObjectId,
        ref: 'role'
    },
    lat: {
        type: Number
    },

    long: {
        type: Number
    }

})

module.exports = mongoose.model('register', RegisterSchema)
