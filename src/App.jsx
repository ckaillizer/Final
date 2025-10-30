import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navigation from './components/Navigation'
import Album from './pages/Album';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Song from './pages/Song';
import Playlist from './pages/Playlist';
import Artist from './pages/Artist';
import Home from './pages/Home';
import Music_List from './pages/Music_List';
//import AlbumModal from './pages/AlbumModal';

function App() {

  return (
    <>
    <div className= "App">
      <BrowserRouter>
       <Navigation/>
        <Routes>
         <Route path="/album" element = {<Album />} />
         <Route path="/song" element = {<Song />} />
         <Route path="/playlist" element = {<Playlist />} />
         <Route path="/artist" element = {<Artist />} />
          <Route path="/home" element = {<Home />} />
          <Route path="/music_list" element = {<Music_List />} />
        </Routes>
       </BrowserRouter>
     </div>
    </>
  );
}

export default App;
