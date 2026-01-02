const mongoose = require("mongoose");


function connectToMongoDB(){
    mongoose
  .connect(
    "mongodb+srv://talahanuman:T%40l%40h%4001@cluster0.tavntpe.mongodb.net/paytm"
  )
  .then((res) => {
    console.log("connected");
  })
  .catch((err) => {
    console.log("error is there");
  });

}
module.exports = {
    connectToMongoDB
}