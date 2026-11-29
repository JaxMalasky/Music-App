import http from "node:http";
import fs from "node:fs";
import path from "node:path";

let playLists = {}; //empty object to hold playlist


let data = fs.readFileSync("playlist.json", "utf8") // reads the contents of playlist.json file

playLists = JSON.parse(data) //loads data from JSON into playlist object so we can manipulate it with code

//objects being passed to the functions are strings

function createPlaylist(playList) {

    if (!Object.hasOwn(playLists, playList)) {  //pass object and item in object to see if it contains it
        playLists[playList] = [];  //if the incoming playlist does not already exist then it is created as an empty playlist
        savePlaylist();     //updates the JSON file with the new playlist 
    }

}



function addSongToPlaylist(playList, song) {  //playlist and song are inputed

    playLists[playList].push(song) //song is pushed to the proper playlist 

    savePlaylist();

}

function getPlaylist(playList) { //returns playlist based of key
    return playLists[playList];
}

function getListOfPlayLists() { //returns playlists object
    return playLists
}

function savePlaylist() {  //write to the JSON file 
    fs.writeFileSync(
        "playlist.json",
        JSON.stringify(playLists, null, 4)
    )

}

function deleteSong(playList, song) {

    const index = playLists[playList].indexOf(song); //splice requries a numerical index so we needed to get one
    console.log("Song requested:", song);
    console.log("Playlist:", playLists[playList]);
    console.log("Index found:", index);
    if (index != -1) {
        playLists[playList].splice(index, 1); //uses splice to remove the song at a specified index 
    } else (
        console.log("Song not on playlist")
    )
    savePlaylist();
}

function deletePlayList(playList) {
    
    if (Object.hasOwn(playLists, playList)) { //check if property exists
        delete playLists[playList]; //if so delete it. 
        savePlaylist();
    } else (
        console.log("Unable to delete non existant playlist")
    )
    
}

export {
    createPlaylist,
    addSongToPlaylist,
    getPlaylist,
    getListOfPlayLists,
    deleteSong,
    deletePlayList
}