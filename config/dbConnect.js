const mongoose = require("mongoose");
const dbConnect = async()=>{
await mongoose.connect(process.env.CONNECTION_STRING)
 try{
    console.log(`Database Connected`)
 }
 catch(error){
    console.log(`Database not connected`,error.message)
    process.exit(1)
 }
}
module.exports = dbConnect;