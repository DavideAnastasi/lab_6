const express = require("express")
const app = express()
const port = 9000

app.use(express.static(__dirname))

app.use(express.json())
app.use(express.urlencoded( {extended: true} ))

app.get("/",(req, res) => {
    res.sendFile(__dirname + "/" + "home.html")
})

app.post("/comment", (req, res) => {
    console.log("hai cliccato sul bottone send")
    console.log(req.body.first)
    console.log(req.body.address)
    console.log(req.body.region)
    console.log(req.body['postal-code'])
    console.log(req.body.comments)
    res.status(200).sendFile(__dirname + "/" + "SUCCESS.html")

})

app.listen(port, () => {
    console.log("il server è in ascolto sulla porta",port)
})