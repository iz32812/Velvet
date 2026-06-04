import { useState, useCallback } from 'react'
import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const toggleMenu = useCallback(() => {
        setMenuOpen(prev => !prev)
    }, [])

    const closeMenu = useCallback(() => {
        setMenuOpen(false)
    }, [])

    return (
        <header>
            <nav className="navbar">
                <div className="logo">
                    <Link to="/" onClick={closeMenu}>
                        <span className="logo-text">Velvet</span>
                    </Link>
                </div>

                <button
                    className="hamburger"
                    onClick={toggleMenu}
                    aria-label="Toggle navigation"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                <ul className={`nav-menu${menuOpen ? ' open' : ''}`}>
                    {[
                        { to: '/', label: 'Home' },
                        { to: '/makeup', label: 'Makeup' },
                        { to: '/skincare', label: 'Skincare' },
                        { to: '/about', label: 'About Us' },
                    ].map(({ to, label }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                onClick={closeMenu}
                                className={({ isActive }) => isActive ? 'active' : ''}
                                end={to === '/'}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}
