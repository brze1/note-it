import { useState, useEffect } from 'react'
import  NavBar  from '../components/NavBar'
import NoteCard from "../components/NoteCard"
import RateLimitedUI from '../components/RateLimitedUI';
import axios from 'axios'
import api from "../utils/axios"
import { BadgePlus} from "lucide-react"
import { Link } from "react-router";

const HomePage = () => {
    const [isRateLimited,setIsRateLimited] = useState(false);
    const [notes,setNotes] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const getNotes = async () => {
            try {
                const res = await api.get("/notes");
                setNotes(res.data);
                setIsRateLimited(false);
            }
            catch(err){
                if(err.response.status == 429){
                    setIsRateLimited(true);
                }
                

            }
            finally {
                setLoading(false);
            }

        }
        getNotes();

    },[])

    return(
        

    <div className="min-h-screen">
        <NavBar/>
        {isRateLimited && <RateLimitedUI/>}

        <div className = "max-w-7xl mx-auto p-4 mt-6">
            {loading && <div className='text-center text-primary py-10'>Loading Notes...</div>}
            {notes.length > 0 && !isRateLimited ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notes.map((note)=>(
                        <NoteCard key={note._id} note={note} setNotes={setNotes}/>

                    ))}
                </div>
            ) : (<div className="flex flex-col items-center justify-center lg:mt-50 md:mt-30 sm:mt-15"><p className=" text-primary font-bold text-4xl text-center">No Notes, Create one below!</p><div className='flex animate-pulse btn btn-ghost p-6 max-w-20'><Link to="/create"><BadgePlus className='size-10'/></Link></div></div>)}
        </div>
    </div>);
}

export default HomePage;