const express  = require("express");
const router = express.Router();
const {getAllNotes,updateNote} = require ("../controllers/noteControllers.js")
const {createNote,getNoteById,deleteNote} = require ("../controllers/noteControllers.js");

router.get("/",getAllNotes);
router.post("/",createNote);
router.get("/:id",getNoteById);
router.put("/:id",updateNote);
router.delete("/:id",deleteNote);

module.exports = router;