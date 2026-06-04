import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { SLIDES } from '../utils/constants'

export default function Home() {
    const [current, setCurrent] = useState(0)
    const intervalRef = useRef(null)

    const nextSlide = useCallback(() => {
        setCurrent(prev => (prev + 1) % SLIDES.length)
    }, [])

    const prevSlide = useCallback(() => {
        setCurrent(prev => (prev - 1 + SLIDES.length) % SLIDES.length)
    }, [])

    useEffect(() => {
        intervalRef.current = setInterval(nextSlide, 4000)
        return () => clearInterval(intervalRef.current)
    }, [nextSlide])

    return (
        <>
            <section style={{ position: 'relative', width: '100%', height: '520px', overflow: 'hidden' }}>
                {SLIDES.map((src, i) => (
                    <img
                        key={src}
                        src={src}
                        alt={`Slide ${i + 1}`}
                        style={{
                            position: 'absolute', inset: 0,
                            width: '100%', height: '100%',
                            objectFit: 'cover',
                            opacity: i === current ? 1 : 0,
                            transition: 'opacity 0.8s ease',
                        }}
                    />
                ))}
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }} />
                <button onClick={prevSlide} style={arrowStyle('left')}>&#10094;</button>
                <button onClick={nextSlide} style={arrowStyle('right')}>&#10095;</button>
                <div style={{ position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
                    {SLIDES.map((_, i) => (
                        <button key={i} onClick={() => setCurrent(i)} style={{
                            width: '10px', height: '10px', borderRadius: '50%', border: 'none',
                            background: i === current ? '#FFB7B2' : 'rgba(255,255,255,0.5)',
                            cursor: 'pointer', padding: 0,
                        }} />
                    ))}
                </div>
                <div className="hero-card" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                    <h1><em>Welcome to Velvet – Beauty & Self-Care</em></h1>
                    <p>Discover the best in makeup and skincare for every occasion.</p>
                    <Link to="/makeup" className="button">Shop Now</Link>
                </div>
            </section>

            <div className="info-grid">
                <div className="info-card">
                    <div className="icon">💄</div>
                    <h2>Makeup Collection</h2>
                    <p>Elevate your look with makeup that celebrates your natural self.</p>
                    <Link to="/makeup" className="button">Go to Makeup</Link>
                </div>
                <div className="info-card">
                    <div className="icon">🌿</div>
                    <h2>Skincare Essentials</h2>
                    <p>Nourish and hydrate your skin with our carefully selected products.</p>
                    <Link to="/skincare" className="button">Go to Skincare</Link>
                </div>
                <div className="info-card">
                    <div className="icon">🌸</div>
                    <h2>About Velvet</h2>
                    <p>Learn about our mission, values, and commitment to cruelty-free beauty.</p>
                    <Link to="/about" className="button">About Us</Link>
                </div>
            </div>
        </>
    )
}

function arrowStyle(side) {
    return {
        position: 'absolute', top: '50%', [side]: '16px',
        transform: 'translateY(-50%)',
        background: 'rgba(0,0,0,0.45)', color: 'white',
        border: 'none', borderRadius: '4px',
        padding: '12px 16px', fontSize: '20px',
        cursor: 'pointer', zIndex: 10,
    }
}
