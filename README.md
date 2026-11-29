# Overview

This is a Web app that allows the user to stream audio to a web application form a localfile filled wiht MP3s.The user can also create, add and delete playlists. It works by using API endpoints in the back end that recieve request from the front and to return data and peform actions. The endpoints extract data through a prameterized url which allows the front end to communciate the create, read, and delete functionality.  

HOW TO USE:
 It was built using Node.js for the backend and the react framework for the front end, as such those frameworks will be required to be installed to get the app running. 

 The backend is hosted through a local Node server and the front end uses vite to localy host the UI. The servers are launched via command in a node terminal and from there the web page should be reachable on the bowser using the localhost:5173 provided that port is available. Also this under the assumption that both the localservers are ran on the same computer. 


The purpose of this project was to learn more about frontend and backend development. I was getting familiar with a backend communicating with a commandline interface so I wanted to step it up a notch and try building a frontend with user interface. I also wanted to learn more about react, which for the purpose of this project may have added a bit more than I could chew

{Provide a link to your YouTube demonstration.  It should be a 4-5 minute demo of the app running and a walkthrough of the code.}

[Software Demo Video](https://youtu.be/0pdv-un_GsU)

# Web Pages

- HomePage - dispalys buttons to navigate to music explorer or playlist viewer
- Exploer - displays a list of playable songs and the audio player with a button to add current song to playlist
- addplaylist - displays a list of playlists to add the currently selected song to
- PlaylistPage - Displays all playlist in JSON and allows user to create and play playlists, navigates to Home or PlaylistPlayer
- PlaylistPlayer - displays a audio player with the selected playlist loaded into it to play each songs in the playlist. 


# Development Environment

{Describe the tools that you used to develop the app}
- Visual Studio Code – IDE
- React – Used to build the user interface using components.
- Vite – Development server and build tool used to run the React application.
- JavaScript (ES Modules) – Used for frontend logic and component functionality.
- HTML – Used to structure the applications UI.
{Describe the programming language that you used and any libraries.}

-Javascript, HTML, and CSS were used in conjuction with React, NOTE: for the css I did not really touch the default app.css that was generated when I installed the framework into the project so all that CSS is not mine. The only css I made are the ones written to the componentes. 

- Node.js  - JS runtime environemtn to run javascript in webbrowser, handels the backend server,requests, and manages playlist functionality. 
- node:http - used to create HTTP server and handle HTTP requests and responses. 
- node:fs - used to read in music directory, stream audio files, and read/write playlist datato JSON file
- node:path - used to constuct file paths such as the music directory file path for streaming audio in the audio endpoin in my server.js file

# Useful Websites

* [React Documentation](https://react.dev/)
* [Node.js Documentation](https://nodejs.org/docs/latest/api/)
* [Vite Documentation](https://vite.dev/)
* [JavaScript Guide](https://www.w3schools.com/js/)

# AI DISCLOSURE
- AI was used for learning specific tools needed in each of the frameworks(useState, useEffect, audio streaming, HTTP server hosting, fetch, component rendering), learning proper syntax in each language, and troubleshooting. 



# Future Work

* Biggest problem is that you can not track to specfic points in the music, I think it has to do with the way the audio streamed but I need to look into that. 
* It may better to switch to passing data through the response body instead of a paramterized url for scalbility puposes if I was considering that. 
* The UI is not that great although functional, it really does not take advantage of reacts capablities. 
* There is a playlistAPi.js in my front end that does not work that is suppose to hold all of the request functions that communicate with the backend API. It would be best to go through and make adjustments so they can all be placed in one file and not individually through out the components. 