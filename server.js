const express = require("express");
require("dotenv").config();
const dbConnect = require("./config/dbConnect");
const app = express();
const authRoute = require("./routes/authRoutes");
const userRoute = require("./routes/userRoutes");
dbConnect()
app.use(express.json());
app.use("/api/auth",authRoute);
app.use("/api/user",userRoute)
const PORT = process.env.PORT || 4000;
app.listen(PORT,()=>{
    console.log(`Server is running on port:${PORT}`)
})