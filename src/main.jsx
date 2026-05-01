
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NoteState from './Context/NoteState.jsx'

createRoot(document.getElementById('root')).render(
 <NoteState>
    <App />
  </NoteState>
  
)
