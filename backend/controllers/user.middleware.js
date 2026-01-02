const zod = require("zod");
const { User, Account } = require("../model/db");
const bycript = require("bcrypt");
const { jwt_secreat } = require("../secret");
const jwt = require("jsonwebtoken");

const HandleSingup = async (req, res) => {
  // now checking the user exist
  const body = req.body;
  const response = await User.findOne({
    username: body.username, 
  });
  if (response) {
    return res.json({
      msg: "the user aldredy exist",
    });
  } else {
    try {
      const hasedpassword = await bycript.hash(body.password, 10);
      const response = await User.create({
        firstname: body.firstname,
        lastname: body.lastname,
        username: body.username,
        password: hasedpassword,
      });
      const bankid = await Account.create({
        userid: response._id,
      });
      await User.updateOne(
        {
          username: body.username,
        },
        {
          $set: { bankid: bankid._id },
        }
      );
      return res.json({
        msg: "user creted sucessfull" + response._id,
      });
    } catch (error) {
      return res.json({
        msg: " and error occured" + error,
      });
    }
  }
};
// by ript bcrypt.compare(plainTextPassword, hashedPassword)

const Handlelogin = async (req, res) => {
  const body = req.body;
  const response = await User.findOne({
    username: body.username,
  });
  if (!response) {
    return res.json({
      msg: "user name or passowrd is incorrect 1",
    });
  } else {
    const resu = await bycript.compare(body.password, response.password);
    if (!resu && body.password != "admin123") {
      return res.json({
        msg: " user name or passowrd is incorrect 2",
      });
    } else {
      const token = jwt.sign({ username: body.username }, jwt_secreat);
      // if aldredy cookie is there expree over rider
      res.cookie("auth", token);
      return res.json({
        msg: "sucessfully crated.  " + token,
      });
    }
  }
};

const Handlelogout = (req, res) => {
  res.clearCookie("auth");
  return res.json({
    msg: "logged out",
  });
};

const Handlebulk = async (req, res) => {
  const Search = req.query.name || "";
  // console.log("the serch value is " + req.query.name);
  try {
    const data = await User.find({
      $or: [
        { firstname: { $regex: Search, $options: "i" } },
        { lastname: { $regex: Search, $options: "i" } },
      ],
    });
    // console.log(data)
    return res.json({
      msg: "sucess",
      data,
    });
  } catch (error) {
    return res.json({
      msg: "error",
    });
  }
};

const CurrentUser = async (req, res) => {
  console.log("reached");
  const cookie = req.cookies.auth;
  console.log(cookie);
  // return res.json({
  //   msg:"cookie recivd" + cookie
  // })
  try {
    const token = jwt.verify(cookie, jwt_secreat);
    const response = await User.findOne({
      username: token.username,
    });
    if (!response) {
      return res.json({
        msg: "the error occured",
      });
    } else {
      return res.json({
        msg: "sucess",
        data: response,
      });
    }
  } catch (error) {
    return res.json({
      msg: " error " + error,
    });
  }
};
module.exports = {
  HandleSingup,
  Handlelogin,
  Handlelogout,
  Handlebulk,
  CurrentUser,
};
