const cloudinary = require('cloudinary').v2;


const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;
const opts = {
    overwrite: 1,
    invalidate: 1,
    reource_type: "auto",

};


cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET
  });

module.exports = (image) =>{
    return new Promise((resolve, reject) =>{
        cloudinary.uploader.upload(image, opts, (error, result) =>{
            if(result && result.secure_url){
                // console.log(result.secure_url);
                return resolve(result.secure_url);
            }

            // console.log(error.message);
            return reject({message: error.message});
        });
    });
};