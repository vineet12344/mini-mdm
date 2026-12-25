const express = require('express');
const app = express();
app.use(express.json()); // parses application/json
app.use(express.urlencoded({ extended: true }));


const devices =  [{id: 1, name: "Pixel 8",os: "android",online: false},
    {id:2, name: "Iphone 12",os: "ios",online: false}]
let nextId = 3
const REQUIRED_KEYS = ["name","os"]


app.get("/",(req,res) => {
    res.json("Welcome to Mini MDM")
})

app.get("/health",(req,res) => {
    res.json({status: "All ok"})
})

app.get("/devices",(req,res) => {
    res.json({devices})
})

app.get("/devices/:id",(req,res) => {
    
    const id = req.params.id
    console.log(typeof id);
    const device = devices.find((d) => d.id == Number(id))

    if(!device){
        return res.status(404).json({error: "device not found"})
    }

    res.json({device})
})

app.post("/devices",(req,res) => {

    console.log("triggered");

    const data = req.body;
    const error = validateDevice(data)

    if(error){
        return res.status(400).json({"Error": error})
    }
    const {name ,os} = data

    const newDevice = {"id": nextId, "name": name, "os": os, online: false}
    console.log("New Device: ",newDevice);
    nextId++
    devices.push(newDevice)
    console.log("Device added successfully");
    res.status(201).json({devices,"nextis": nextId})
    
})

app.patch("/devices/:id",(req,res)=>{
    const ID = Number(req.params.id)
    const body = req.body
    console.log(ID);
    console.log(body);
    

    const error = validateDeviceOnline(body)
    if(error !== null){
        return res.status(error.statusCode).json({"Error": error.error})
    }

    // const contains = devices.filter(d=>d.id === ID)
    const contains = devices.map(d => d.id)
    console.log("Contains: ",contains);
    
    if(!contains.includes(ID)) {
        return res.status(404).json({"error": "Device not found"})
    }

    let update = devices.find(d => d.id === ID)
    update.online = body.online

    res.status(200).json({"Success": "Device patched successfully",devices})

})

function validateDeviceOnline(body){
    
    if(typeof body !== "object" || typeof body === null || Array.isArray(body)){
        return {"statusCode": 400,"error": "Body must be type object"}
    }

    if(typeof body.online !== "boolean"){
        return {"statusCode": 400,"error": "online must be a boolean value"}
    }

    return null
    
}

// function validateBody(body){
//     if(typeof body !== "object" || typeof body === null || Array.isArray(body)){
//         return {"statusCode": 400,"error": "Body must be type object"}
//     }

//     if(typeof body.online !== "boolean"){
//         return {"statusCode": 400,"error": "online must be a boolean value"}
//     }

//     const ids = devices.filter(d => d.id)

//     if(!(ids.includes(body.id))){
//         return {"statusCode": 404,"error": "device not found , invalid id"}
//     }

//     return null
    
// }

function validateDevice(body){


    if(body !== "object" || typeof body === null || Array.isArray(body)){
        return "request body must be a JSON object"
    }

    const missing = REQUIRED_KEYS.filter(key => !(key in body));
    
    if(missing.length){
        return "Invalid Keys"
    }

    if(typeof body.name !== "string"){
        return "Invalid Device name,must be a string"
    }

    if(body.name.trim() === ""){
        return "name must not be empty"
    }

    if(!(["android","ios"].includes(body.os))){
        return "os must be either Android or IOS"
    }

    return null
}

app.listen(3000,()=>console.log("Listening on Port 3000"))

// console.log(validateDevice({ name: "Pixel", os: "ios" }));   // valid
// // console.log(validateDevice(undefined));
// console.log(validateDevice({ name: 5, os: "ios" }));
// console.log(validateDevice({ name: "   ", os: "ios" }));
// // console.log(validateDevice({ name: "x", os: "windows" }));
// console.log(validateDevice({ name: 5, os: "ios" }));
// console.log(validateDevice({ name: "   ", os: "ios" }));