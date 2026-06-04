export default function About() {
    return (
        <section className="page-section">
            <div className="about-container">
                <div className="about-card">
                    <h2>About Us</h2>
                    <p>
                        <strong>Welcome to Velvet – Beauty & Self-Care, where elegance meets empowerment.</strong>
                    </p>
                    <p>
                        At Velvet, we believe beauty is more than skin deep. Our mission is to help you feel confident,
                        radiant, and cared for inside and out. Whether you're perfecting your makeup routine or nourishing
                        your skin, we provide products that are thoughtfully crafted, cruelty-free, and designed to celebrate
                        your natural glow.
                    </p>
                    <p>
                        Founded with love and passion, our brand blends luxury with self-love. From richly pigmented cosmetics
                        to gentle, effective skincare, every item is made to enhance your beauty while encouraging self-care
                        as a daily ritual — not a rare treat.
                    </p>
                    <p>
                        Join us on a journey of beauty that's soft, bold, and authentically <em>you</em>. Because with
                        Velvet, it's not just about how you look — it's about how you <strong><em>feel</em></strong>.
                    </p>
                </div>

                <img
                    src="images/aboutus.jpg"
                    alt="Velvet Model"
                    style={{
                        width: '380px',
                        maxWidth: '100%',
                        height: '420px',
                        objectFit: 'cover',
                        borderRadius: '12px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    }}
                />
            </div>
        </section>
    )
}
