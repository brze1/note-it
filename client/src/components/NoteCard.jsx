import { Link } from "react-router";
import { Trash2 } from "lucide-react"
import {formatDate} from "../utils/utils.jsx"
import api from "../utils/axios.js"
import toast from "react-hot-toast"
const NoteCard = ({note,setNotes}) => {
    const handleDelete = async (e,id) => {
        e.preventDefault();
        if(!window.confirm("Are you sure you want to delete this note?")) return;
        try {
            await api.delete(`/notes/${id}`)
            toast.success("Note Deleted!")
            setNotes((prev)=> prev.filter(note=>note._id !== id)) // get rid of deleted note from array


        }
        catch (err) {
            console.error("error:" + err)
            toast.error("Error deleting Note")

        }

    }

    return (<Link
      to={`/note/${note._id}`} note={note} 
      className="card bg-base-200 hover:shadow-lg shadow-black transition-all duration-200 
      border-t-4 border-solid border-secondary"
    >
        <div className="card-body">
            <h3 className="card-title text-primary">{note.title}</h3>
            
            <p className="line-clamp-2">{note.content}</p>
            
            <div className="card-actions justify-end">
                <p>{note.updatedAt ? formatDate(note.updatedAt) : formatDate(note.createdAt)}</p>
                <button className="btn btn-ghost btn-xs" onClick={(e)=> handleDelete(e,note._id)}><Trash2 className="size-5"/></button>
                
            </div>
            
            
        </div>

    </Link>)
}

export default NoteCard;