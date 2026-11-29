import { useState, useEffect } from 'react';


function Explorer({ setCurrentPage, updateCurrentSong  }) {
    const [songs, setSongs] = useState([]); //exlusive state array to be populated by songs
    const [currentSong, setCurrentSong] = useState(null);


    useEffect(() => {
        getSongs(setSongs);
    }, []);
    //prevents the component looping the render



    return (
        <div>
            <h2>Music Explorer</h2>

            {/* Song table */}
            <table>
                <thead>
                    <tr>
                        <th>Song</th>
                    </tr>
                </thead>

                <tbody>
                    {songs.map(song => ( //map all objects in the array 
                        <tr
                            key={song}

                        >
                            <td style={{ border: "1px solid black" }}>{song}</td>
                            <td> <button onClick={() => {setCurrentSong(song); updateCurrentSong(song);}} style={{ border: "1px solid black" }}> PLAY </button> </td>

                        </tr>
                    ))}
                </tbody>
            </table>
            <div>
                <p> ------------------------------------------</p>
                <p> ------------------------------------------</p>
                <p> ------------------------------------------</p>
            </div>

            {currentSong !== null && ( // if currentsong is selecteed
                <div>
                    <p>Selected song: {currentSong}</p>

                    <audio
                        controls
                        src={`http://localhost:3000/api/audio?file=${encodeURIComponent(currentSong)}`} //audo component handels request itself, it just needs the url
                    />
                    <button onClick={() => setCurrentPage("playlistadd")} >Add to playlist</button>
                </div>

            )}

            <button onClick={() => setCurrentPage("home")}>HOME</button>



        </div>




    );
}

//used in explorer component--------------------------------------------------------------\\
 async function getSongs(setSongs) {
    const response = await fetch("http://localhost:3000/api/songs");
    const data = await response.json();

    setSongs(data);
    console.log(data);
}




export default Explorer;