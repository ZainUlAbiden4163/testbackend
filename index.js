
require("dotenv").config()
const express = require('express');
const app = express();
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get("/twitter",(req,res)=>{
    res.send("This page is of twitter of zain ul abioden")
})


app.get("/login" , (req,res)=>{
res.send("Please Login with you credentials")
})

app.get("/youtube" , (req,res)=>{
    res.send("<h1>This is a heading of h1 tag</h1>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});