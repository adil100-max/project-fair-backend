//1 import mongoose
const mongoose = require('mongoose')

//2 schema creation
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique:true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  github: {
    type: String
  },

  livelink: {
    type: String
  },

  profile: {
    type: String
  }
})

//3 create model
const users = mongoose.model("users", userSchema)

//4 export model
module.exports = users
