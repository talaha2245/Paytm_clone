const express = require("express");
const router = express.Router();
const {
  HandleSingup,
  Handlelogin,
  Handlelogout,
  Handlebulk,
  CurrentUser,
} = require("../controllers/user.middleware");
const { Handleinput, verify } = require("../controllers/inputcheck");

router.post("/signup", Handleinput, HandleSingup);
router.post("/login", Handlelogin);
router.post("/logout", Handlelogout);
router.get("/current", CurrentUser);
router.get("/bulk", verify, Handlebulk);

module.exports = router;
