
///NOT IN USE





//used in explorer component--------------------------------------------------------------\\
export async function getSongs(setSongs) {
    const response = await fetch("http://localhost:3000/api/songs");
    const data = await response.json();

    setSongs(data);
    console.log(data);
}


//used in PlayList component-------------------------------------------------------------\\
export async function getPlaylist(setPlaylist) {

    const response = await fetch("http://localhost:3000/api/playlists");
    const data = await response.json();

    setPlaylist(Object.keys(data)); //converts object recived into an array to be used through .map
    console.log(data);
}

export async function createPlayList(playList, setPlaylist) {
    const url = `http://localhost:3000/api/playlist/create?name=${encodeURIComponent(playList)}`;
    const response = await fetch(url, { method: "POST" });
    // const data = await response.json();

    getPlaylist(setPlaylist) //refresh laylists
}

export async function deletePlayList(playList, setPlaylist) {
    const url = `http://localhost:3000/api/playlist/deleteplaylist?playlist=${encodeURIComponent(playList)}`;
    const response = await fetch(url, { method: "DELETE" });
  

    getPlaylist(setPlaylist) //refresh laylists
}


//used in PlayListPlayer Component-------------------------------------------------------------\\
export async function deleteFromPlayList(currentPlayList, songToPlay, playList ){
const songToDelete = playList[songToPlay];
const url = `http://localhost:3000/api/playlist/deletesong?playlist=${encodeURIComponent(currentPlayList)}&song=${encodeURIComponent(songToDelete)}`;
const response = await fetch(url, {
    method: "DELETE"
});

 // Refresh playlist from backend
    const updatedResponse = await fetch(
        `http://localhost:3000/api/playlist?playlist=${encodeURIComponent(currentPlayList)}`
    );

    const updatedData = await updatedResponse.json();

    setPlayList(updatedData);


}


export async function getPlaylist(currentPlayList, setPlayList) {

    const url = `http://localhost:3000/api/playlist?playlist=${encodeURIComponent(currentPlayList)}`;
    const response = await fetch(url);
    const data = await response.json();

    setPlayList(data);
    console.log(data);
}






//---------------used in PlayListadd component--------//
export async function getPlaylists(setPlaylist) {

    const response = await fetch("http://localhost:3000/api/playlists");
    const data = await response.json();

    setPlaylist(Object.keys(data)); //converts object recived into an array to be used through .map
    console.log(data);
}

export async function addToPlayList(currentSong,playList) {
    console.log("Song being sent:", currentSong);
    console.log("Playlist being sent:", playList);

    const url = `http://localhost:3000/api/playlist/add?song=${encodeURIComponent(currentSong)}&playlist=${encodeURIComponent(playList)}`; 
    const response = await fetch(url, { method: "POST" });
    //const data = await response.json();

    //console.log(data);

   
}

