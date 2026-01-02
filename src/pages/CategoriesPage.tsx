import React from 'react';
import { PRODUCTS, CATEGORY_DETAILS } from '../data/mockData';

interface CategoriesPageProps {
    onSelectCategory: (category: string) => void;
}

const CategoriesPage: React.FC<CategoriesPageProps> = ({ onSelectCategory }) => {
    // Helper to find a product image for the category background
    const getCategoryBg = (cat: string) => {
        const product = PRODUCTS.find(p => p.category === cat);
        return product ? product.image : 'var(--card-bg)';
    };

    const SECTIONS = [
        {
            title: "SYSTEMS DIVISION",
            code: "DIV-01 // HVY",
            description: "Pre-assembled computational monoliths and field units.",
            categories: ['DESKTOPS', 'LAPTOPS']
        },
        {
            title: "CORE ARCHITECTURE",
            code: "DIV-02 // LGC",
            description: "Central processing and graphical synthesis engines.",
            categories: ['CPU', 'GPU']
        },
        {
            title: "MEMORY & STORAGE",
            code: "DIV-03 // MEM",
            description: "Volatile data banks and long-term archival vaults.",
            categories: ['RAM', 'STORAGE']
        },
        {
            title: "INTERFACE & CONTAINMENT",
            code: "DIV-04 // PHY",
            description: "Physical housing chassis and visual output terminals.",
            categories: ['CASES', 'MONITORS']
        }
    ];

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', animation: 'fadeIn 0.5s ease' }}>
            <div style={{ marginBottom: '5rem', borderBottom: '4px solid var(--accent)', paddingBottom: '2rem' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '0.5rem', lineHeight: '0.9' }}>SECTOR DIRECTORY</h1>
                <div style={{ fontFamily: 'Roboto Mono', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <span>CLASSIFIED HARDWARE DIVISIONS // AUTHORIZED ACCESS ONLY</span>
                    <span>SECURE CONNECTION ESTABLISHED</span>
                </div>
            </div>

            {SECTIONS.map((section, idx) => (
                <div key={section.code} style={{ marginBottom: '6rem' }}>
                    <div className="section-header">
                        <div>
                            <div className="section-meta">
                                0{idx + 1} // {section.code}
                            </div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', margin: 0 }}>{section.title}</h2>
                        </div>
                        <div className="section-desc">
                            {section.description}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                        {section.categories.map(cat => {
                            const details = CATEGORY_DETAILS[cat] || { desc: 'HARDWARE', sub: 'UNKNOWN' };
                            const bg = getCategoryBg(cat);

                            return (
                                <div
                                    key={cat}
                                    className="category-card"
                                    onClick={() => onSelectCategory(cat)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => e.key === 'Enter' && onSelectCategory(cat)}
                                >
                                    <div className="category-bg" style={{ background: bg }}></div>
                                    <div className="category-content">
                                        <div className="category-sub">SECTOR: {cat}</div>
                                        <div className="category-title">{cat}</div>
                                        <div className="category-desc">
                                            <span style={{ color: 'var(--accent)' }}>&gt;</span> {details.desc}
                                        </div>
                                    </div>

                                    {/* Decorative corner accents */}
                                    <div style={{ position: 'absolute', top: 0, right: 0, width: '20px', height: '20px', borderTop: '2px solid var(--accent)', borderRight: '2px solid var(--accent)' }} />
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, width: '20px', height: '20px', borderBottom: '2px solid var(--text-secondary)', borderLeft: '2px solid var(--text-secondary)' }} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}

            <div style={{ marginTop: '4rem', padding: '2rem', border: '1px dashed var(--border)', textAlign: 'center', color: 'var(--text-secondary)' }}>
                END OF DIRECTORY // ADDITIONAL SECTORS REQUIRE LEVEL 6 CLEARANCE
            </div>
        </div>
    );
};

export default CategoriesPage;
