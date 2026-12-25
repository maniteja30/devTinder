const express = require("express");

const app = express();

app.use("/user", [(req, res, next)=>{  //handle any request
    //route handler
    console.log("1st response");
    res.send("Response must be sent"); //if there is no response and nothing will happen it will keep loading until some time 
    // next(); //without this the 2nd route handler won't be executed
}, (req, res)=>{
    console.log("2nd response");
    res.send("second route handler");
}])  // chain of route handlers possible but don't forget to use next()
// we can send array of functions it will work or array of some functions and also single function like [,,],

app.listen(7777, ()=>{
    console.log("Server listening on port 7777");
})




// app.get("/user", (req, res)=>{    //this will only handle get call to /user
//     console.log(req.query);  //when sent request with query which starts with ? and key value pairs can be seperated by & we can log them 
//     res.send({
//         firstname: "Maniteja",
//         lastname: "Mellacheruvu"
//     });
// })

// app.get("/user/:userid/:name/:password", (req, res)=>{  // : means dynamic route
//     console.log(req.params);
//     res.send("Dynamic routes");
// })

// app.get(/a/, (req, res)=>{ // if anywhere in the path a is there this will work 
//     res.send("only a enough");
// })

// app.get(/^\/ab?c$/, (req, res)=>{ //optional b  , \ is escape char so the route "/" can be used again
//     res.send("abc");
// })

// app.get(/^\/a(kb)?c$/, (req, res)=>{ //optional kb  , \ is escape char so the route "/" can be used again
//     res.send("abc");
// })

// app.get(/^\/ab+c$/, (req, res)=>{  //add as many b's as you want 
//     res.send("abbbbbc");
// })


// app.get(/^\/ab.*c$/, (req, res)=>{  //add anything inbetween ab , c
//     res.send("abmonkeyc");
// })

// app.listen(7777, ()=>{
//     console.log("serving is running on 7777");
// });