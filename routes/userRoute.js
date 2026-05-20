const {getUser,createUser}=require("../controller/userController")

const handleUserRoute = (req,res)=>{
    // console.log(req.method)
    if(req.url=="/" && req.method=="GET"){
        res.end("Home")
    }
    else if(req.url=="/users" && req.method=="GET"){
        // console.log("Fetching users...")
        // res.setHeader("Content-Type","application/json")
        // res.statusCode=200
        // res.end(JSON.stringify(users))
        getUser(req,res)
    }
    else if(req.url=="/users" && req.method=="POST"){
        createUser(req,res)
        // let body=""
        // req.on("data",(chunk)=>{
        //     console.log("Streaming data...")
        //     body+=chunk.toString()
        //     // console.log(body)
        // })
        // req.on("end",()=>{
        //     const data = JSON.parse(body)
        //     console.log(data)
        //     users.push(data.name)
        //     res.statusCode=201
        //     res.end("User Created Successfully!")
        // })
        // res.end("Create users...")
    }
    else{
        res.statusCode=404
        res.end("404 Not Found!")
    }
    // res.end("This is Backend!")
}

module.exports=handleUserRoute;