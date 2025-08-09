import {useState, useEffect} from "react" 

import {Link, useNavigate, useParams} from "react-router"
import {ArrowLeftIcon, LoaderIcon, Trash2} from "lucide-react"
import api from "../utils/axios"
import toast from "react-hot-toast"

const NoteDetailPage = () => {

    const [note,setNote] = useState(null)
    const [loading,setLoading] = useState(true)
    const [saving,setSaving] = useState(false)
    
    const navigate = useNavigate();
    const {id} = useParams();
    
    
    useEffect(()=>{
        const fetchNote = async()=>{
            try {
                const res = await api.get(`/notes/${id}`);
                setNote(res.data);

            }
            catch (err){
                console.error("Error:"+ err)

            }
            finally{
                setLoading(false)
            }
        }
        fetchNote()
    },[id])
    console.log({note})

    const handleDelete = async () => {

        try {
            
            await api.delete(`/notes/${id}`);
            navigate("/")

        }

        catch(err) {
            toast.error("Error Deleting Note")
            console.log("handleDelete() Error:: " + err)
        }
       

    }

    const handleSave = async () => {
        if (!note.title.trim() || !note.content.trim()){
            toast.error("All fields must be Completed")
            return
        }
        setSaving(true);
        try{
            
            await api.put(`/notes/${id}`,{title:note.title,content:note.content})
            
        }
        catch(err){

        }
        finally{
            setSaving(false)
        }
    }

    if(loading){
        return(<div className="min-h-screen bg-base-100 flex items-center justify-center">
            <LoaderIcon className="animate-spin size-10"/>
            </div>)
        
    }

    return(
    <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                <Link to={"/"} className="btn btn-ghost mb-6">
                    <ArrowLeftIcon className="size-5"/>
                    Back To Notes
                </Link>
                <button className=" btn btn-error btn-outline" onClick={handleDelete}>
                    <Trash2 className="size-5 "/>
                    <div className="text-lg">
                        Delete Note
                    </div>
                </button>
                </div>
                <div className="card bg-base-200">
                    <div className="card-body">
                        <label className="label">
                                <div className="label-text text-md ">Title</div>
                            </label>
                        <div className="form-control mb-4">
                            
                            <input 
                                type="text" 
                                placeholder="Note title" 
                                value={note.title} 
                                onChange={(e)=>setNote({...note,title:e.target.value})} 
                                className="input input-border ml-4">

                            </input>
                        </div>
                        <label className="label">
                                <div className="label-text text-md ">Content</div>
                            </label>
                        <div className="form-control mb-4">
                            
                            <textarea 
                                type="text" 
                                placeholder="Note Content" 
                                value={note.content} 
                                onChange={(e)=>setNote({...note,content:e.target.value})} 
                                className="textarea textarea-bordered h-32 ml-4 mb-8">
                                                    
                            </textarea>
                        </div>
                        <button disabled={saving} onClick={handleSave}className="btn btn-ghost mx-auto p-5">{saving ? "Saving...":"Save"} </button>


                    </div>
                </div>
            </div>
        </div>
    </div>)
}

export default NoteDetailPage;