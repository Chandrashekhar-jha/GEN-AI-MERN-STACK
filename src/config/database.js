const mongoose = require("mongoose")

async function connectToDB(){
try{
   await mongoose.connect(process.env.MONGO_URI)
    console.log("Arrey Bhenchod");
}
catch(err){
    console.log("Abbey Yaar!!")
}
}

module.exports = connectToDB