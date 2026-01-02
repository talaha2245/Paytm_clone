const { Account, User } = require("../model/db");
const { jwt_secreat } = require("../secret");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const Handlebalance = async (req, res) => {
  const cookie = req.cookies.auth;
  const data = jwt.verify(cookie, jwt_secreat);
  const response = await User.findOne({
    username: data.username,
  });
  console.log(response);
  console.log("the bank response " + response.bankid);
  const bank = await Account.findOne({
    _id: response.bankid,
  });
  console.log(bank);
  return res.json({
    msg: "the bank balance is ",
    balance: bank.balance,
  });
};

const HandleTransaction = async (req, res) => {
  // will will need 3 paramater  form the user
  // from the user --> wee will get by auth token of the the user
  // to the user
  // amsount
  try {
    const reciversUsername = req.body.reciversUsername;
    const amount = req.body.amount;
    const cookie = req.cookies.auth;
    const token = jwt.verify(cookie, jwt_secreat);
    const Sender = await User.findOne({
      username: token.username,
    });
    // getting sender bank id
    const SenderBankAccount = await Account.findOneAndUpdate(
      {
        _id: Sender.bankid,
      },
      {
        $inc: { balance: -amount },
      },
      {
        new: true,
      }
    );
    const Reciver = await User.findOne({
      username: reciversUsername,
    });
    // fetching his bank details
    const ReciverBankAccount = await Account.findOneAndUpdate(
      {
        _id: Reciver.bankid,
      },
      {
        $inc: { balance: +amount },
      },
      {
        new: true,
      }
    );
    return res.json({
      msg: "sucess   updated accounsts ",
      bool: 1
    });
  } catch (error) {
    return res.json({
      msg: "error ahs occured" + error,
    });
  }
};

module.exports = {
  Handlebalance,
  HandleTransaction,
};
