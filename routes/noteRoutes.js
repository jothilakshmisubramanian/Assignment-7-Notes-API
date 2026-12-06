
const express = require("express");
const router = express.Router();

const Note = require("../models/Note");

// GET all notes
router.get("/", async (req, res) => {
    try {
        const filter = {};

        if (req.query.category) {
            filter.category = req.query.category;
        }

        const notes = await Note.find(filter);

        // Temporary debugging
        console.log("Database:", Note.db.name);
        console.log("Notes found:", notes.length);

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST a new note
router.post("/", async (req, res) => {
    try {
        const { title, content, category } = req.body;

        const newNote = new Note({
            title,
            content,
            category
        });

        const savedNote = await newNote.save();

        res.status(201).json(savedNote);

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: error.message });
    }
});

// GET note by ID
router.get("/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        res.status(500).json({ message: error.message });
    }
});

// PUT - Update note
router.put("/:id", async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(updatedNote);

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        res.status(500).json({ message: error.message });
    }
});

// DELETE a note
router.delete("/:id", async (req, res) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);

        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully",
            deletedNote
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
