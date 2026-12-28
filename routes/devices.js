const express = require("express")
const {validateDevice,validateDeviceOnline} = require("../validators")


const router = express.Router();

const devices =  [{id: 1, name: "Pixel 8",os: "android",online: false},
    {id:2, name: "Iphone 12",os: "ios",online: false}]
let nextId = 3


router.get("/",(req,res) => {
    res.json({devices})
})

router.get("/:id",(req,res) => {
    
    const id = req.params.id

    const device = devices.find((d) => d.id == Number(id))

    if(!device){
        return res.status(404).json({error: "device not found"})
    }

    res.json({device})
})

router.post("/",(req,res) => {

    const data = req.body;
    const error = validateDevice(data)

    if(error){
        return res.status(400).json({"error": error})
    }
    const {name ,os} = data
    const newDevice = {"id": nextId, "name": name, "os": os, online: false}
    nextId++
    devices.push(newDevice)
    res.status(201).json({device: newDevice})
    
})

router.patch("/:id",(req,res)=>{
    const ID = Number(req.params.id)
    const body = req.body
    const error = validateDeviceOnline(body)
    
    if(error !== null){
        return res.status(error.statusCode).json({"error": error.error})
    }

    const device = devices.find(d => d.id === ID)
    if (!device) { return res.status(404).json() }
    device.online = body.online
    res.status(200).json({device: device})
})


router.delete("/:id",(req,res)=>{
    const ID = Number(req.params.id)
    const index = devices.findIndex(d=>d.id === ID)

    if( index !== -1){

        devices.splice(index,1)
        res.status(204).send()
    }else{
        res.status(404).json({"error": "device not found"})

    }

})

module.exports = router;