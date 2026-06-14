require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());


// Logger Middleware
app.use((req,res,next)=>{
    console.log(
        `${req.method} ${req.url} ${new Date()}`
    );
    next();
});


// Routes
app.use("/api/books", require("./routes/books"));


// Invalid Route Handler
app.use((req,res)=>{
    res.status(404).json({
        message:"Route not found"
    });
});


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");

    app.listen(process.env.PORT,()=>{
        console.log(
            `Server running on port ${process.env.PORT}`
        );
    });
})
.catch(err=>{
    console.log(err);
});