
import { useState, useEffect, useMemo, useCallback } from "react";
import ProductCard from "../components/ProductCard";
import { SKINCARE_API_URL } from "../utils/constants";

export default function Skincare() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(SKINCARE_API_URL)
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch skincare products");
                return res.json();
            })
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load skincare products.");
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
        <>
            <section className="page-section">
                <h1>Skincare Essentials</h1>

                {loading && (
                    <div className="loading-state">
                        <div className="loading-spinner" />
                        <p>Loading products...</p>
                    </div>
                )}

                {error && !loading && (
                    <div className="error-state">&#9888; {error}</div>
                )}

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
        </>
    );
}