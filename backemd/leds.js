const mongoose = require('mongoose')

const leds = new mongoose.Schema({
    name : String ,
    Email : String,
    pohne : Number,
    status : String,
    date :String
})
 
const ledsmodul = mongoose.model('leds' , leds)
module.exports= ledsmodul; 