require("dotenv").config()

const mongoose = require("mongoose");


const dbConecction = async () => {
    await mongoose.connect(`mongodb+srv://${process.env.DV_USER}:${process.env.DV_PASSWORD}@${process.env.DV_CLUSTER}.ylwzz.mongodb.net/${process.env.DV_NAME}?retryWrites=true&w=majority&appName=Prueba`)
}


module.exports = {
    dbConecction,
}

