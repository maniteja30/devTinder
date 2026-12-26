const mongoose = require("mongoose");

const connectDB = async()=>{
    await mongoose.connect("mongodb+srv://mmaniteja872_db_user:xdimJnNsKQC2I7r0@nodejs.o56vhao.mongodb.net/devTinder");
};

module.exports = connectDB;



