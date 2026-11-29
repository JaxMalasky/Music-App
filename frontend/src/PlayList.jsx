import { useState, useEffect } from 'react';



function PlayList({ setCurrentPage, updateCurrentPlaylist }) {
    const [playList, setPlaylist] = useState([]); 
    const [newPlaylistName, setNewPlaylistName] = useState("");

    useEffect(() => {
        getPlaylist(setPlaylist);
    }, []);

    return (


        <div>

            <form>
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
                                    <button type="button" onClick={() => { updateCurrentPlaylist(playlist), setCurrentPage("playlistplayer"); }}>
                                        PLAY
                                    </button>
                                    <button type="button" onClick={() => {deletePlayList(playlist, setPlaylist)}}>
                                        DELETE
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>



                <p>Create Playlist</p>
                <input type="text"
                    placeholder="playlist name"
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}  //e.target refers to the input element that triggered the event.
                ></input><button type="button" onClick={() => createPlayList(newPlaylistName, setPlaylist)}>Create</button>
            </form>

            <button onClick={() => setCurrentPage("home")}>HOME</button>
        </div>




    );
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
export default PlayList;