import { useState, useEffect, useMemo, useCallback } from "react";
import ProductCard from "../components/ProductCard";
import { MAKEUP_API_URL } from "../utils/constants";

export default function Makeup() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(MAKEUP_API_URL)
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch makeup products");
                return res.json();
            })
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load makeup products.");
                setLoading(false);
            });
    }, []);

    const handleAddToCart = useCallback((title) => {
        alert(`${title} has been added to your cart!`);
    }, []);

    const sortedProducts = useMemo(() => {
        return [...products].sort((a, b) => a.title.localeCompare(b.title));
    }, [products]);

    return (
        <section className="page-section">
            <h1>Makeup Essentials</h1>

            {loading && (
                <div className="loading-state">
                    <div className="loading-spinner" />
                    <p>Loading products…</p>
                </div>
            )}

            {error && !loading && <div className="error-state">⚠️ {error}</div>}

            {!loading && !error && (
                <div className="product-grid">
                    {sortedProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            {...product}
                            onAdd={handleAddToCart}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
