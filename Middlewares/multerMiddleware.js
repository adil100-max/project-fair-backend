const multer=require('multer')
//to store multer data, all words are predefined
const storage=multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./uploads')//disk storage is a function it has 2 properties destination and file name
    },
    //set image name
    filename:(req,file,callback)=>{
       const filename = `image-${Date.now()}-${file.originalname}`
        callback(null,filename)
    }
})
const fileFilter = (req, file, callback) => {
  if (
    file.mimetype === 'image/png' ||
    file.mimetype === 'image/jpeg' ||
    file.mimetype === 'image/jpg'
  ) {
    callback(null, true)
  } else {
    callback(new Error("Only png, jpeg, jpg allowed"), false)
  }
}
const multerConfig=multer({
storage,fileFilter
})
module.exports=multerConfig