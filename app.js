const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


app.get("/",(req,res)=>{
    res.json({message:"From backend side"})
})
app.use("/api/org", require("./routes/orgRoutes"));
app.use("/api/emp", require("./routes/empRoutes"));

module.exports = app;