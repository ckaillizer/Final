const express = require("express");
const router = express.Router(); // ✅ make sure this line exists
const { Song, Album, Artist } = require("../models");

// Create new song
router.post("/new", async (req, res) => {
  // your create logic here
});

// Get all songs
router.get("/", async (req, res) => {
  // your get logic here
});

// Update song
router.put("/:id", async (req, res) => {
  // your update logic here
});

// Delete song
router.delete("/:id", async (req, res) => {
  // your delete logic here
});

module.exports = router; // ✅ export router
