const express = require('express');
const router = express.Router();
const { Playlist } = require('../models');

// ✅ POST /new
router.post('/new', async (req, res) => {
    try {
        const playlistData = req.body;
        await Playlist.create(playlistData);
        res.status(200).send({
            message: "Successfully created"
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred during adding new playlist",
            error: error.message
        });
    }
});

// ✅ GET /
router.get('/', async (req, res) => {
    try {
        const listOfPlaylist = await Playlist.findAll();
        res.status(200).send({

        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while retrieving playlist data.",
            error: error.message
        });
    }
});

// ✅ PUT /:id
router.put('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { name, description } = req.body;

        const updatedPlaylist = await Playlist.update(
            {
                name,
                description
            },
            { where: { id: id } }
        );

        res.status(200).send({
            message: "Successfully updated"
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred when updating playlist record.",
            error: error.message
        });
    }
});

// ✅ DELETE /:id
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await Playlist.destroy({
            where: { id: id }
        });

        res.status(200).send({
            message: "Deleted Successfully",
            deleted
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred when deleting playlist record.",
            error: error.message
        });
    }
});

module.exports = router;
