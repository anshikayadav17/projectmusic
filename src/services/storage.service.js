/*const {ImageKit} = require("@imagekit/nodejs")


const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(file){
    const result = await ImageKitClient.file.upload({
        file,
        fileName:"music_" +DataTransfer.now(),
        folder:"yt-completebackend2/music"

    })
    
     return result;
    
}
module.exports ={uploadFile}*/


const {ImageKit} = require("@imagekit/nodejs")


const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})


async function uploadFile(file){

    const result = await ImageKitClient.files.upload({
        file,
        fileName:"music_" + Date.now(),
        folder:"yt-completebackend2/music"

    })
    
    return result;
    
}


module.exports ={uploadFile}