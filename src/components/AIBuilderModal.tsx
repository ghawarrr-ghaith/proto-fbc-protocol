import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from '../data/mockData';
import { Product, AIRecommendation } from '../types';

interface AIBuilderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddBuildToCart: (products: Product[]) => void;
}

const AIBuilderModal: React.FC<AIBuilderModalProps> = ({ isOpen, onClose, onAddBuildToCart }) => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleBuild = async () => {
        if (!prompt.trim()) return;
        setLoading(true);
        setError('');
        setRecommendation(null);

        try {
            // Note: In a real app, do not expose API_KEY in frontend code.
            // Assuming process.env.API_KEY is available via build system (Vite).
            const apiKey = import.meta.env.VITE_API_KEY || (process as any).env.API_KEY;
            if (!apiKey) {
                throw new Error("API KEY MISSING");
            }

            const ai = new GoogleGenAI({ apiKey });

            const productContext = PRODUCTS.map(p => ({
                id: p.id,
                name: p.name,
                category: p.category,
                price: p.price,
                tagline: p.tagline
            }));

            const response = await ai.models.generateContent({
                model: 'gemini-2.0-flash-exp',
                contents: `You are a futuristic shop assistant. Available products: ${JSON.stringify(productContext)}. 
        User Request: ${prompt}`,
                config: {
                    systemInstruction: "Select the best matching products for the user request. Return a JSON object with a 'reasoning' string and 'productIds' array.",
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            reasoning: { type: Type.STRING },
                            productIds: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING }
                            }
                        },
                        required: ['reasoning', 'productIds']
                    }
                }
            });

            if (response.text) {
                const result = JSON.parse(response.text);
                setRecommendation(result);
            }
        } catch (err: any) {
            console.error(err);
            setError(`COMPUTATION FAILED: ${err.message || 'CHECK NEURAL LINK.'}`);
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = () => {
        if (recommendation?.productIds) {
            const products = recommendation.productIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) as Product[];
            onAddBuildToCart(products);
            onClose();
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
                <div className="modal-header">
                    <h2>SYSTEM ARCHITECT</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                </div>
                <div style={{ padding: '2rem' }}>
                    {!recommendation ? (
                        <>
                            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Describe your requirements.</p>
                            <textarea
                                className="bureau-input"
                                rows={4}
                                value={prompt}
                                onChange={e => setPrompt(e.target.value)}
                                placeholder="I need a high-end gaming PC..."
                                disabled={loading}
                            />
                            {error && <p style={{ color: 'var(--accent)', marginTop: '0.5rem' }}>{error}</p>}
                            <button className="bureau-btn" style={{ marginTop: '1rem', width: '100%' }} onClick={handleBuild} disabled={loading}>
                                {loading ? 'CALCULATING...' : 'GENERATE'}
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="ai-terminal-output">
                                <p style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}><span style={{ color: 'var(--accent)' }}>&gt;</span> {recommendation.reasoning}</p>
                                <ul>
                                    {recommendation.productIds.map(id => {
                                        const p = PRODUCTS.find(prod => prod.id === id);
                                        return p ? <li key={id}>{p.name} - ${p.price}</li> : null;
                                    })}
                                </ul>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button className="bureau-btn" style={{ flex: 1 }} onClick={handleAccept}>ACCEPT</button>
                                <button className="bureau-btn" style={{ flex: 1, borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }} onClick={() => setRecommendation(null)}>RETRY</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AIBuilderModal;
