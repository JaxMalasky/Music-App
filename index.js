import fs from "node:fs";
import path from "node:path";

//index.js used for testing backend


const files = fs.readdirSync("music")

console.log(files)


//path function


function getSongPath(songName) {

return path.join("music", songName);

}

console.log(getSongPath("candybar theme.mp3"))
const testPath = getSongPath("candybar theme.mp3")
console.log(fs.statSync(testPath))  //statsync good for verifying exisiting file