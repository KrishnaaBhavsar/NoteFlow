const express = require ("express");
const app = express();
const port = process.env.PORT || 3000;
const noteRoutes = require ("./routes/noteRoutes.js")
const cors = require("cors");


require("./config/db");
require("dotenv").config();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
app.get("/",(req,res)=>{
    res.send("working root");
})

app.use("/api/notes",noteRoutes);


app.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
})
