import { useState, useEffect } from 'react';

function PlayListPlayer({currentPlayList, setCurrentPage}){
const [songToPlay, setSongToPlay] = useState(0); //songToPlay is index for currentplaylist array
const [playList, setPlayList] = useState([])

 useEffect(() => {
        getPlaylist(currentPlayList, setPlayList);
    }, [currentPlayList]); //runs on intial mount and when currentPlaylist changes

console.log("Playlist being sent:", playList);
console.log("Song being sent:", playList[songToPlay]);


return (

<div>


{playList.length > 0 && ( //conditional render, intial render will not have a song loaded so it crashes 
    <p>{playList[songToPlay].replace(".mp3", "")}</p>
)}
 {playList.length > 0 && (
    <audio controls autoPlay src={`http://localhost:3000/api/audio?file=${encodeURIComponent(playList[songToPlay])}`}
    onEnded={() => setSongToPlay(songToPlay < playList.length - 1 ? songToPlay + 1 : 0)} />
    
)}
    <button onClick={() => setSongToPlay(songToPlay > 0 ? songToPlay - 1 : playList.length - 1)}>
    Previous
    </button>
    <button onClick={() => setSongToPlay(songToPlay < playList.length - 1? songToPlay + 1 : 0)}>
    Next
    </button>


<button onClick={() => setCurrentPage("playlist")}>Return to Playlists</button>
<button onClick={() => deleteFromPlayList(currentPlayList,songToPlay, playList ,setPlayList)}>Remove from Playlist</button>

</div>

)


async function deleteFromPlayList(currentPlayList, songToPlay, playList){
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

    setPlayList(updatedData); //setPlaylist with updated playlist songs


}


}





async function getPlaylist(currentPlayList, setPlayList) {

    const url = `http://localhost:3000/api/playlist?playlist=${encodeURIComponent(currentPlayList)}`;
    const response = await fetch(url);
    const data = await response.json();

    setPlayList(data);
    console.log(data);
}


//used in PlayListPlayer Component-------------------------------------------------------------\\




export default PlayListPlayer;