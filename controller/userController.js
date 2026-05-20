const users = require("../data")

const getUser = (req,res)=>{
    console.log("Fetching users...")
    res.setHeader("Content-Type","application/json")
    res.statusCode=200
    res.end(JSON.stringify(users))
}

const createUser = (req,res)=>{
    let body=""
    req.on("data",(chunk)=>{
        console.log("Streaming data...")
        body+=chunk.toString()
            // console.log(body)
    })
    req.on("end",()=>{
        const data = JSON.parse(body)
        console.log(data)
        users.push(data.name)
        res.statusCode=201
        res.end("User Created Successfully!")
    })
}

module.exports = {getUser,createUser}