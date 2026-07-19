require('dotenv').config()
const express = require("express");
const mongoose=require("mongoose");

const { userrouter } = require("./routes/user");
const { courserouter } = require("./routes/course");
const { adminrouter }=require("./routes/admin");
const app = express();
app.use(express.json());
app.use("/api/v1/user", userrouter);
app.use("/api/v1/course", courserouter);
app.use("/api/v1/admin" , adminrouter);

 async function main(){
  await  mongoose.connect("process.env.MONGO_URL")

app.listen(3000);
console.log("listning to port 3000")
}
main();






