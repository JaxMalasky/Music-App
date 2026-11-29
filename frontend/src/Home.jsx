function Home({setCurrentPage}) {
    return (

        
        <div>
            <p>WELCOM TO MUSIC PLAYER</p>
        <button onClick={() => setCurrentPage("explorer")}>Explore Songs</button>
        <p> </p>
        <button onClick={() => setCurrentPage("playlist")}>Play Lists</button>
        </div>
       
    )
}

export default Home