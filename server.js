import http from "node:http";
import fs from "node:fs";
import path from "node:path";

import {             //import playlist functions
    createPlaylist,
    addSongToPlaylist,
    getPlaylist,
    getListOfPlayLists,
    deletePlayList,
    deleteSong
} from "./playlist.js";




const server = http.createServer((request, response) => {  //request, what is asked, response what is given in response


    //CORS headers //PERMISSION FOR FRONT END TO ACCESES BACKEND 
//needed to because servers are on different ports or "Origins", but it tells the browser which request headers the front end is allowed to use
response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
response.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
response.setHeader("Access-Control-Allow-Headers", "Content-Type");


// if the OPTIONS request is not handeled the browser will block requests. 
if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
}
///------------------------------------------------------


if(request.url === "/"){ // root path
   //  response.write("Welcome to my music server");
        response.end();
}


else if(request.method === "GET" && request.url === "/api/songs"){//get songs
    
     const songs = fs.readdirSync("music"); //reads music directory into songs 
    
    response.writeHead(200, { //response.writeHead(statusCode, headers);
        "content-type": "application/json"
    });

    response.end(JSON.stringify(songs)) //passes songs list to front end as JSON

}else if(request.method === "GET" && request.url.startsWith("/api/audio") ){

    const url = new URL(request.url,"http://localhost:3000") // URL(takes the requested end of the URL and adds it to the inputed base that is the second parameter)


    const requestedSong = url.searchParams.get("file"); //gets the song name form the parameterized URL
    const songPath = path.join("music", requestedSong) //creates a song path : "music/requestedSong"

    response.writeHead(200, { 
        "content-type": "audio/mpeg" //tells the browser how to interpreted the data
    });

    const audioStream = fs.createReadStream(songPath); //sends audio data in chuncks instead of a full file size

    audioStream.pipe(response) //pipe will end the response after the data is done streaming.

}else if(request.method === "POST" && request.url.startsWith("/api/playlist/create") ){ //CREATE PLAYLIST

const url = new URL(request.url, "http://localhost:3000");
const playListName = url.searchParams.get("name"); //looks for name in the URL and will load that value into playlistName

createPlaylist(playListName); //creates playlist with the value from the url. 
response.end("Playlist created!");
 
}else if(request.method === "POST" && request.url.startsWith("/api/playlist/add") ){//ADD SONG TO PLAYLIST

const url = new URL(request.url, "http://localhost:3000");
const songToAdd = url.searchParams.get("song");
const playList = url.searchParams.get("playlist")
addSongToPlaylist(playList, songToAdd);

response.end("Song added to playlist!");

}else if(request.method === "GET" && request.url.startsWith("/api/playlists") ){ //GET LIST OF PLAYLISTS

    const url = new URL(request.url,"http://localhost:3000") // URL(takes the requested end of the URL and adds it to the inputed base that is the second parameter)


    response.writeHead(200, {
        "content-type": "application/json"
    });

    const listOfPlayLists = getListOfPlayLists()

    response.end(JSON.stringify(listOfPlayLists))    

}else if(request.method === "DELETE" && request.url.startsWith("/api/playlist/deleteplaylist") ){ //DELETE PLAYLIST

    const url = new URL(request.url,"http://localhost:3000") 

    const playList = url.searchParams.get("playlist")
    deletePlayList(playList)

    response.end("playlist deleted")

}else if(request.method === "DELETE" && request.url.startsWith("/api/playlist/deletesong") ){ //DELETE SONG IN PLAYLIST
    console.log("inside deleteson")
    const url = new URL(request.url,"http://localhost:3000") 

  
    const playList = url.searchParams.get("playlist")
    const song = url.searchParams.get("song")
    deleteSong(playList, song)

    response.end("song deleted")

}else if(request.method === "GET" && request.url.startsWith("/api/playlist") ){ //RETURN A SINGLE PLAYLIST

    const url = new URL(request.url,"http://localhost:3000") 
    response.writeHead(200, {
        "content-type": "application/json"
    });
    const playList = url.searchParams.get("playlist")
    

    response.end(JSON.stringify(getPlaylist(playList)))    

}


});


server.listen(3000, () => {  // start listining for incoming requests 

    console.log("server Runing")
});