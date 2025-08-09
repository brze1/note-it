import mongoose from "mongoose"

const noteSchema = new mongoose.Schema({
    title: {
        type:String,
        required:true,
    },
    content:{
        type:String,
        required:true,
    },
}, {timestamps:true} // MongoDB by default will give createdAt and updatedAt values if this is included
);


const Note = mongoose.model("Note",noteSchema);

export default Note;

