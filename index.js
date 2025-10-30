const express = require('express');
const app = express();
const PORT = 3005;
const db = require('./models');
const albumRouter = require('./routes/album');
const artistRouter = require('./routes/artist');
const playlistRouter = require('./routes/playlist');
const songRouter = require('./routes/song');
//const music_playlistRouter = require('./routes/music_playlist');
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.use('/api/album', albumRouter);
app.use('/api/artist', artistRouter);
app.use('/api/playlist', playlistRouter);
app.use('/api/song', songRouter);
//app.use('/api/music_playlist', songRouter);

db.sequelize.sync()
  .then(() => {
    app.listen(PORT, () => 
      console.log(`Server running at http://localhost:${PORT}`)
    );
  })
  
