const mongoose = require('mongoose')

const test = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    }
})

mongoose.model("TEST", test)
