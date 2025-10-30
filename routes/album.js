const express = require('express');
const router = express.Router();
const { Album } = require('../models');

// GET all albums
router.get('/', async (req, res) => {
  try {
    const albums = await Album.findAll({
      attributes: ["id", "title", "release_year"] // include id!
    });
    res.status(200).json(albums);
  } catch (error) {
    console.error("Get Albums Error:", error);
    res.status(500).json({ message: "Error retrieving albums", error });
  }
});

// POST create new album
router.post('/', async (req, res) => {
  try {
    const { title, release_year } = req.body;
    if (!title || !release_year) {
      return res.status(400).json({ message: "Title and release year are required" });
    }

    const album = await Album.create({ title, release_year });
    res.status(201).json(album);
  } catch (error) {
    console.error("Create Album Error:", error); 
    res.status(500).json({ message: "Error creating album", error: error.message });
  }
});

// PUT update album
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { title, release_year } = req.body;

    if (!title || !release_year) {
      return res.status(400).json({ message: "Title and release year are required" });
    }

    const album = await Album.findByPk(id);
    if (!album) return res.status(404).json({ message: "Album not found" });

    await album.update({ title, release_year });
    res.status(200).json(album);
  } catch (error) {
    console.error("Update Album Error:", error);
    res.status(500).json({ message: "Error updating album", error });
  }
});

// DELETE album
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Album.destroy({ where: { id } });
    if (deleted === 0) return res.status(404).json({ message: "Album not found" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    console.error("Delete Album Error:", error);
    res.status(500).json({ message: "Error deleting album", error });
  }
});

module.exports = router;
