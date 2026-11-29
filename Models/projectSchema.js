//1 import mongoose
const mongoose = require('mongoose')

//2 schema creation
//A Schema defines what data your project should have.

//think of it like a structure/template for a project.
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  language: {
    type: String,
    required: true
  },
  github: {
    type: String,
    required: true
  },
  livelink: {
    type: String,
    required: true
  },
  overview: {
    type: String,
    required: true
  },
  projectImage: {
    type: String,
    required: true
  },
  userId: {
    type: String,
    required: true
  }
})

// create a model
const projects = mongoose.model('projects', projectSchema)//A Model is used to work with the MongoDB collection.

module.exports = projects//it can be available for other files so export