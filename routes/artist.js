const express = require("express");
const router = express.Router();
const { Song } = require("../models");

// Middleware to parse JSON
router.use(express.json());

// CREATE a new song
router.post("/", async (req, res) => {
  try {
    const { title, duration, genre, AlbumId, ArtistId } = req.body;
    if (!title || !duration || !genre || !AlbumId || !ArtistId) {
      return res.status(400).send({ message: "All fields are required" });
    }

    const song = await Song.create({ title, duration, genre, AlbumId, ArtistId });
    res.status(201).send({ message: "Song added", song });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error adding song", error: err.message });
  }
});

// READ all songs
router.get("/", async (req, res) => {
  try {
    const songs = await Song.findAll();
    res.status(200).send(songs);
  } catch (err) {
    res.status(500).send({ message: "Error fetching songs", error: err.message });
  }
});

// UPDATE a song
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, duration, genre, AlbumId, ArtistId } = req.body;

    const [updated] = await Song.update(
      { title, duration, genre, AlbumId, ArtistId },
      { where: { id } }
    );

    if (!updated) return res.status(404).send({ message: "Song not found" });
    res.status(200).send({ message: "Song updated" });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error updating song", error: err.message });
  }
});

// DELETE a song
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Song.destroy({ where: { id } });
    if (!deleted) return res.status(404).send({ message: "Song not found" });
    res.status(200).send({ message: "Song deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error deleting song", error: err.message });
  }
});

module.exports = router;
