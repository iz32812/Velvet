import { useState, useEffect, useRef, useCallback } from 'react'

export default function ScrollToTop() {
    const [visible, setVisible] = useState(false)
    const mountedRef = useRef(true)

    useEffect(() => {
        mountedRef.current = true
        const handleScroll = () => {
            if (mountedRef.current) {
                setVisible(window.scrollY > 300)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            mountedRef.current = false
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const scrollUp = useCallback(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [])

    if (!visible) return null

    return (
        <button
            className="scroll-top-btn"
            onClick={scrollUp}
            aria-label="Scroll to top"
            title="Back to top"
        >
            ↑
        </button>
    )
}
