const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");

const app = express();

app.use(express.json()); ///middle ware of express to convert json to javascript object and (already) attach it to req.body

app.post("/signup", async (req, res)=>{

    const userObj = req.body;
    try{
        const user = new User(userObj);   //creating an instance of User model
        await user.save();
        res.send("User saved successfully");
    }catch(err){
        res.status(400).send("Some error in adding data:"+ err);
    }
});

app.get("/user", async (req, res)=>{
    try{
        fn = req.body.firstName;
        const users = await User.find({firstName: fn});
        res.send(users);
    }catch(err){
        res.status(400).send("Something went wrong");
    }
})

app.get("/feed", async (req, res)=>{
    try{
        const users = await User.find({});
        res.send(users);
    }
    catch(err){
        res.send("Something went wrong");
    }
})

app.delete("/user", async (req, res)=>{
    const userId = req.body.userId;
    try{
        const user = await User.findByIdAndDelete(userId);
        console.log(user);
        res.send("User delete by id successfully"); 
    }catch(err){
        res.send("Something went wrong");
    }
})

app.patch("/user", async (req, res)=>{
    const email = req.body.email;
    const user = await User.findOne({email: email});
    const userId = user._id;
    try{
        const user = await User.findByIdAndUpdate(userId, req.body);
        console.log(user);
        res.send("User updated successfully");

    }catch(err){
        res.send("Something went wrong");
    }
})



connectDB().then(()=>{
    console.log("Database connection established....");
    app.listen(7777, ()=>{
        console.log("Server listening on port 7777");
    })
}).catch((err)=>{
    console.error("Database cannot be connected", err);
});







// app.get("/getUserData", (req, res)=>{
//     try{
//         // logic of db call and get user data
//         throw new Error("Error");
//         res.send("user data sent");  // but what if there is some error ?
//     }
//     catch(err){
//         res.status(500).send("Something went wrong");
//     }
 
// })

// app.use("/", (err, req, res, next)=>{   //this order should be followed error should be first only always 
//     if(err){                            // one type of error handling geenral way is try catch approach
//         console.log("error");           // try to keep this towards the end 
//         res.status(500).send("Something went wrong");      //if there is no error above this will not even be executed 
//     }                                                      //this is special middle wares only for errors 
// })

// app.listen(7777, ()=>{
//     console.log("Server listening on port 7777");
// })





// const { adminAuth, userAuth }  = require("./middlewares/auth");

// // handle auth middlewares for all get, post, patch, delete requests
// app.use("/admin", adminAuth);
// app.get("/admin/getAllData", (req, res)=>{   // but first we need to check authorization of admin
    
//     // check if request is authorized if not then send error that you are not admin
//     // but if admin is having multiple apis then do we need to do this again and again ? 

//     res.send("All data sent");

// });
// app.get("/admin/daleteUser", (req, res)=>{
//     // logic of delete a user
//     res.send("Deleted a user");
// });
// app.post("/user/login", (req, res)=>{
//     res.send("User logged in successfully");
// });
// app.get("/user", userAuth, (req, res)=>{
//     res.send("User data sent");
// });

// app.listen(7777, ()=>{
//     console.log("Server running on 7777");
// });










// app.use("/user", [(req, res, next)=>{  //handle any request
//     //route handler
//     console.log("1st response");
//     res.send("Response must be sent"); //if there is no response and nothing will happen it will keep loading until some time 
//     // next(); //without this the 2nd route handler won't be executed
// }, (req, res)=>{
//     console.log("2nd response");
//     res.send("second route handler");
// }])  // chain of route handlers/MIDDLEWARES possible but don't forget to use next()
// // we can send array of functions it will work or array of some functions and also single function like [,,],
// //or we can also do another app.use without doing another route handler function inside same app.use it will work same

// //the main use of this next function and all is for middle wares
// // Actually the function handling the route is route handler every function middle is MIDDLE WARE

// app.listen(7777, ()=>{
//     console.log("Server listening on port 7777");
// })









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