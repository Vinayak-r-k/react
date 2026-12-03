import Home from './components/pages/home'
import About from './components/pages/about'
import Services from './components/pages/service'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Contact from './components/pages/contact'
import Login from './components/pages/login'
import Register from './components/register'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>} />
        <Route path="/service" element={<Services/>}/>
  
        
      </Routes>
    </BrowserRouter>
  )
}

export default App