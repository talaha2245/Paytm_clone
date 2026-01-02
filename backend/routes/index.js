const express = require("express");
const UserRouter = require("./user.Router")
const Accountrouter = require("./account.roter")

const router = express.Router()


router.use("/user",UserRouter)
router.use("/account",Accountrouter)
module.exports = router
