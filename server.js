const http = require("http")
const handleUserRoute = require("./routes/userRoute")

const server = http.createServer((req,res)=>{
    handleUserRoute(req,res)
})

server.listen(8000,()=>{
    console.log("Server is listening...")
})