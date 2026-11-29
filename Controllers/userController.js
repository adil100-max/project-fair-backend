// 1.import userSchema or model
const users = require('../Models/userSchema')
const jwt=require('jsonwebtoken')

//2. Register logic
exports.register = async (req, res) => {

  // accept data from client
  const { username, email, password } = req.body
  console.log(username, email, password)//check values display like username,mail,password

  try {

    // Find user with this email OR username."
    const existingUser = await users.findOne({
  $or:[
    {email},
    {username}
  ]
})//users is model in this model we set email,username,password and find email
    console.log(existingUser)

    if (existingUser) {
      return res.status(406).json("User already registered")
    }

    // create new user
    const newUser = new users({
      username,
      email,
      password,
      github: "",
      livelink: "",
      profile: ""
    })

    await newUser.save()

    res.status(200).json(newUser)

  } catch (err) {
    res.status(500).json("Register failed...")
    console.log(err);
    
  }
}
//login logic
exports.login=async(req,res)=>{
  //accept data from client
  const {email,password}=req.body
  try{
    //check if email and password in db
    const existingUser=await users.findOne({email,password})
    if(existingUser){
      const token=jwt.sign({userId:existingUser._id},"super2026")
      console.log(token);

      
      res.status(200).json({existingUser,token})
    }
    else{
      res.status(404).json("invalid email or password")
    }

  }
  catch(err){
    res.status(500).json("login failed..."+err)
  }
}