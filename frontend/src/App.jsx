import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './Home'
import Explorer from './Explorer'
import PlayList from './PlayList'
import PlayListAdd from './PlayListAdd'
import PlayListPlayer from './PlayListPlayer'

function App() {
  //these use states
  const [currentSong, updateCurrentSong] = useState(null);
  const [currentPage, setCurrentPage] = useState("home")
  const [currentPlaylist, updateCurrentPlaylist] = useState(null);

  return (
    <div>{currentPage === "home" ? <Home setCurrentPage={setCurrentPage} />
      : currentPage === "explorer" ? <Explorer setCurrentPage={setCurrentPage} updateCurrentSong={updateCurrentSong} />
      :currentPage === "playlist" ? <PlayList setCurrentPage={setCurrentPage} updateCurrentPlaylist={updateCurrentPlaylist} />
      :currentPage === "playlistadd" ? <PlayListAdd currentSong={currentSong} setCurrentPage={setCurrentPage} />
      :currentPage === "playlistplayer" ? <PlayListPlayer currentPlayList={currentPlaylist} setCurrentPage={setCurrentPage} />
      :<p>Unkonwn page</p>}
    </div>

  )


}




export default App
