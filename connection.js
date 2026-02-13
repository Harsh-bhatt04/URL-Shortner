import mongoose from "mongoose"

async function connectMongoDB(url){
    return mongoose.connect(url).then(()=> console.log("Mongo connected")
    ).catch((err)=> console.log(err)
    )
}

export {connectMongoDB,}