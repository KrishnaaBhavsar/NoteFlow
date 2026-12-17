const mongoose = require ("mongoose");

// const { Schema } = mongoose;

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },

    content:{
        type:String,
        required:true
    },

    // createdAt:{
    //     type:Date,
    //     required:true
    // },

    // updatedAt:{
    //     type:Date,
    //     required:true
    // }


},{timestamps:true});

const Note = mongoose.model("Note",noteSchema);

module.exports=Note;

