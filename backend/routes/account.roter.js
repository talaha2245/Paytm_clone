const express = require("express");
const { verify } = require("../controllers/inputcheck");
const {
  Handlebalance,
  HandleTransaction,
} = require("../controllers/account.middleware");
const { Account } = require("../model/db");
const router = express.Router();

router.get("/balance", verify, Handlebalance);
router.post("/transfer", HandleTransaction);
router.get("/allacc", async (req, res) => {
  const data = await Account.find({});
  res.json({
    msg: JSON.stringify(data),
  });
});

module.exports = router;
