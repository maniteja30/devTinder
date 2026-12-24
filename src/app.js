const express = require("express");

const app = express();

app.use("/test", (req, res)=>{
    res.send("This is test endpoint");
})

app.use("/hello", (req, res)=>{
    res.send("This is hello endpoint");
})

app.use((req, res)=>{
    res.send("This is / endpoint");
})

app.listen(7777);