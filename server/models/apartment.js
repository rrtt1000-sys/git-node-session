const mongoose = require("mongoose")
const User=require('./users')
const apartmentschema = new mongoose.Schema({

    cost: {
        type: Number,
        required: true
    },
    region: {
        type: String,
       
    },
    rating: {
        type: Number,
        default: 0
    },
    address: {
        type: String


    },
    beds: {
        type: Number,
        required: true
    },
    desc: {
        type: String
    },
    details: [{ type: String }],

    owner: {
        type: mongoose.Types.ObjectId,
        ref:'User'
    },
    imgurl: {
        type: String
    }

   
}, { timestamps: true })
module.exports = mongoose.model("apartment", apartmentschema)