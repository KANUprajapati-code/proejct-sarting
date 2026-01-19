const express = require('express')
const mongoose = require('mongoose');
const ledsmodul = require('./leds');

const app = express();
const PORT = 3000;
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/")
.then(()=>{
    console.log("databse connected")
})  
.catch((err)=>{
    console.log("error in database connection" , err)
});


app.get('/',(req,res)=>{
    res.send("hellwo word")
} )

app.get('/leads' , async (req,res)=>{
    const data = await ledsmodul.find();
    res.send(data)

})

app.post('/leadsadd',async (req,res)=>{
    const { name ,Email ,pohne ,status ,date} = req.body;
    await ledsmodul.create( {name ,Email ,pohne ,status ,date});
    res.end("data added successfully")
})

app.patch('/ledsupdtes/:id',async(req,res)=>{
    const{id}=req.params;
    const { name ,Email ,pohne ,status ,date} = req.body;
    await ledsmodul.findByIdAndUpdate( id,{ name ,Email ,pohne ,status ,date})
    res.end("data updated successfully")
})

app.delete('/leadsdelets/:id', async (req,res)=>{
    const {id} = req.params;
   await ledsmodul.findByIdAndDelete(id)
    res.end("data deleted successfully")
})

app.listen(PORT,(req,res)=>{
    console.log(`this server is runig in ${PORT}`)
})