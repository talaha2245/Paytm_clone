const zod = require("zod")
const jwt =  require('jsonwebtoken')
const {jwt_secreat} = require("../secret");
const { User } = require("../model/db");

const zodSchema = zod.object({
  firstname: zod.string(),
  lastname: zod.string(),
  username: zod.string().email(),
  password: zod.string(),
});

console.log("this is screcte in verfy ",jwt_secreat)
const Handleinput = (req,res,next) =>{
    const body = req.body
    console.log(body)
    const response = zodSchema.safeParse(body)
    if(!response.success){
        console.log(response)
        return res.json({
            msg : "chek the format eof data"
        })
    }
    console.log("correct data ")
    next()
}

const verify = async (req,res,next) =>{
    const cookie = req.cookies.auth
    try {
        const token = jwt.verify(cookie,jwt_secreat)
        // console.log("the token is"+ JSON.stringify(token))
        const response = await User.findOne({
            username:token.username
        })
        // console.log("the response form Verify " + response)
        if(!response){
            return res.json({
                msg : "You are not authorised 5"
            })
        }
        next();

    } catch (error) {
        console.log("error")
        return res.json({
            msg : "You are not authorised  sned my Verify " + error
        })
    }

}

module.exports = {
    Handleinput,
    verify
}