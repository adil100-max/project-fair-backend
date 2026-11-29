//1.import express
const express=require('express')
const userController=require('../Controllers/userController')
const projectController=require('../Controllers/projectController')
const jwtMiddleware = require('../Middlewares/jwtMiddleware')
const multerConfig = require('../Middlewares/multerMiddleware')

//2 create a router object of express to define path
const router=express.Router()
//3 Register api call
router.post('/register',userController.register)

//4 login api call
router.post('/login',userController.login)
//5 add project api call
router.post('/project/add-project',jwtMiddleware,multerConfig.single('projectImage'),projectController.addProject)
//6 get a particular project details API
router.get('/project/get-auser-project',jwtMiddleware,projectController.getAProject)
//7.Get 3 project details for home project
router.get('/project/home-project',projectController.getHomeProjects)
// //8.get all project details
 router.get('/project/all-user-project',jwtMiddleware,projectController.getAllUserProjects)
 //9.delete user projects
 router.delete('/project/delete-user-project/:pid',jwtMiddleware,projectController.deleteUserProject)
 //10 update user project
 router.put('/project/update-user-project/:pid',jwtMiddleware,multerConfig.single('projectImage'),projectController.updateUserProject)

module.exports=router;//we can use index.js