import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Makeup from '../pages/Makeup'
import Skincare from '../pages/Skincare'
import About from '../pages/About'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/makeup" element={<Makeup />} />
            <Route path="/skincare" element={<Skincare />} />
            <Route path="/about" element={<About />} />
        </Routes>
    )
}
