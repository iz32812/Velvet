import { useState, useCallback } from 'react'

export default function ProductCard({ title, description, price, image, emoji }) {
    const [added, setAdded] = useState(false)

    const handleAdd = useCallback(() => {
        if (added) return
        setAdded(true)
        alert(`${title} has been added to your cart!`)
    }, [added, title])

    return (
        <div className="product-card fade-in">
            {image ? (
                <img src={image} alt={title} className="product-image"
                     onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }} />
            ) : null}
            <div
                className="product-image-placeholder"
                style={{ display: image ? 'none' : 'flex' }}
            >
                {emoji || '✨'}
            </div>
            <div className="product-content">
                <div className="product-title">{title}</div>
                <div className="product-desc">{description}</div>
                <div className="product-price">{price}</div>
            </div>
            <button
                className={`button add-to-cart${added ? ' added' : ''}`}
                onClick={handleAdd}
            >
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
        </div>
    )
}
