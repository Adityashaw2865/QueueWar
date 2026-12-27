import { createRoot } from 'react-dom/client'
import App from './App'
import Room from './Room'
import './index.css'
const inRoom = new URLSearchParams(location.search).has('room')
createRoot(document.getElementById('root')).render(inRoom ? <Room /> : <App />)
