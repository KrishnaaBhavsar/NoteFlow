const Note = require("../models/notes");
const mockNotes = require("../data/mockNotes");
const mongoose = require("mongoose");

module.exports.getAllNotes = async(req,res)=>{
    try{
        const notes = await Note.find();
        
        return res.status(200).json({
            success:true,
            notes
        });
        
    }catch(error){
        return res.status(500).json({
            success:false,
            message : error.message
        });
    }
};

module.exports.createNote = async(req,res)=>{
   try{
        const{title,content} = req.body;

        const newNote = await Note.create({
            title,
            content
        });

        res.status(201).json({
            message:"note created successfully",
            note:newNote
        });
   }catch(error){
    res.status(500).json({
        message:"error creating note",
        error:error.message
    });
   }
};

module.exports.getNoteById = async(req,res)=>{
    try{
        let {id} = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID."
            });
        }
        
        const note = await Note.findById(id);


        if(!note){
            return res.status(404).json({
                success:false,
                message:"Note not found"
            });
        }

        res.status(200).json({
            message:"note get successfully",
            note

        });

        
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Internal Server error"
        });
    }
};

module.exports.updateNote = async(req,res)=>{
    try{
        const{id} = req.params;
        const{title,content} = req.body;

        const updatedNote = await Note.findByIdAndUpdate(id,
            {title,content},
            {returnDocument:"after",
                runValidators:true});

        if(!updatedNote){
            return res.status(404).json({
                success:false,
                message:"Note not found"
            });
        }

        return res.status(200).json({
            success:true,
            message:"Note updated successfully",
            note:updatedNote
        });

    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports.deleteNote = async(req,res)=>{
    try{
        const {id} = req.params;

        const deletedNote = await Note.findByIdAndDelete(id);

        if(!deletedNote){
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully",
            note: deletedNote
        });


    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}