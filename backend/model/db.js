
const mongoose = require("mongoose");

const Userschema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  username: String,
  password: String,
  bankid : {
    type : mongoose.Schema.Types.ObjectId,
    ref:"Account"
  }
});


const User = mongoose.model("User", Userschema);

const accoutschema = new mongoose.Schema({
  userid : {
    type: mongoose.Schema.Types.ObjectId,
    ref:'User',
    required : true
  },
  balance :{
    type : Number,
    default:5000
  }
})

const Account  = mongoose.model("Account",accoutschema)
module.exports = {
  User,
  Account
}
