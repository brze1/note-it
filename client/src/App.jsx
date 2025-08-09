import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import CreateNotePage from './pages/CreateNotePage'
import NoteDetailPage from './pages/NoteDetailPage'
import toast, { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <>
    
      
    
    
    
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path='/create' element={<CreateNotePage/>}/>
      <Route path='/note/:id' element={<NoteDetailPage/>}/>
    </Routes>
    

    </>
  )
}

const getNotes = () => {

}

export default App;