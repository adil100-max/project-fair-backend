const jwt=require('jsonwebtoken')
//token verification
const jwtMiddleware=(req,res,next)=>{
    console.log("Inside jwt middleware");
    try{
        //get the token
    const token=req.headers['authorization'].slice(7)
    console.log(token);
    //verify the token
    const jwtVerification=jwt.verify(token,"super2026")
    console.log(jwtVerification);//payload -userId
    req.payload=jwtVerification.userId
    
    

    next();

    }
    catch(err){
        res.status(401).json({"AuthorizationError":err.message});
    }
    
}
module.exports=jwtMiddleware