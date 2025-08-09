import {ArrowLeftIcon} from "lucide-react"
import {Link, useNavigate} from "react-router"
import {useState} from "react"
import toast from "react-hot-toast"
import axios from "axios"
import api from "../utils/axios"
const CreateNotePage = () => {
    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [loading,setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        
        e.preventDefault();
        
        if(!title || !content){
            toast.error("All fields are required.")
            
            console.log(buttonRateLimit)
        }

        setLoading(true);
        try {
            await api.post("/notes", {title,content});
            toast.success("Note Created Successfully!");
            navigate("/");


        }
        catch (err){
            console.log("Error creating note",err)

        }
        finally{
            setLoading(false);
        }

    }
    return (
    <div className="min-h-screen bg-base-200">
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <Link to={"/"} className="btn btn-ghost mb-6">
                <ArrowLeftIcon className="size-5"/>Back To Notes</Link>

            
            <div className="card bg-base-300">
                <div className="card-body">
                <h2 className="card-title">Create New Note</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-control my-4 flex justify-center">
                        
                        <input type="text" placeholder="Note Title" className="input input-bordered" value={title} onChange={(e) => setTitle(e.target.value)}></input>
                    </div>
                    <div className="form-control mb-4 flex justify-center">
                        
                        <textarea type="text" placeholder="Write your note here..." className="textarea textarea-bordered h-32" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                    </div>
                    <div className="card-actions justify-end">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "Creating..." : "Create Note"}
                        </button>
                    </div>
                </form>
            </div>
            </div>

        </div>
    </div>
    </div>
)}

export default CreateNotePage;