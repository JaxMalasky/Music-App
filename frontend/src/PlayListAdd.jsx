import { useState, useEffect } from 'react';

function PlayListAdd({ currentSong, setCurrentPage } ) {
console.log("PlayListAdd received:", currentSong);

const [playList, setPlaylist] = useState([]);



 useEffect(() => {
        getPlaylists(setPlaylist);
    }, []);



    return (


        <div>
            <table>
                <thead>
                    <tr>
                        <th>PlayLists</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>
                    {playList.map(playlist => (
                        <tr key={playlist}>
                            <td style={{ border: "1px solid black" }}>
                                {playlist}
                            </td>

                            <td style={{ border: "1px solid black" }}>
                                <button type="button" onClick={() => addToPlayList(currentSong,playlist)}>
                                    ADD
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <button onClick={() => setCurrentPage("explorer")}>Return</button>

        </div>


    );
}


 async function getPlaylists(setPlaylist) {

    const response = await fetch("http://localhost:3000/api/playlists");
    const data = await response.json();

    setPlaylist(Object.keys(data)); //converts object recived into an array to be used through .map
    console.log(data);
}

 async function addToPlayList(currentSong,playList) {
    console.log("Song being sent:", currentSong);
    console.log("Playlist being sent:", playList);

    const url = `http://localhost:3000/api/playlist/add?song=${encodeURIComponent(currentSong)}&playlist=${encodeURIComponent(playList)}`; 
    const response = await fetch(url, { method: "POST" });
    //const data = await response.json();

    //console.log(data);

   
}


export default PlayListAdd;