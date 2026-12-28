const express = require("express")
const deviceRouter = require("./routes/devices")

const app = express()
app.use(express.json())


app.get("/",(req,res) => {
    res.json("Welcome to Mini MDM")
})

app.get("/health",(req,res) => {
    res.json({status: "All ok"})
})

app.use("/devices",deviceRouter)

module.exports = app;
