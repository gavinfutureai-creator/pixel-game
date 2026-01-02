import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const Result = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { score, total, error } = state || { score: 0, total: 0 };
    const passed = score >= (total / 2); // Simple 50% pass logic, or use env var
    const [showReview, setShowReview] = React.useState(false);

    return (
        <Layout>
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '1rem',
                textAlign: 'center',
                width: '100%',
                overflowY: 'auto',
                padding: '1rem'
            }}>
                <h1 style={{
                    fontSize: '2rem',
                    color: passed ? 'var(--color-primary)' : 'red',
                    textShadow: '4px 4px 0 #000',
                    margin: 0
                }}>
                    {passed ? 'VICTORY' : 'GAME OVER'}
                </h1>

                <div className="pixel-border" style={{ padding: '1rem', backgroundColor: '#fff', color: '#000', marginBottom: '1rem' }}>
                    <p style={{ fontSize: '1rem', margin: '0 0 0.5rem 0' }}>SCORE</p>
                    <p style={{ fontSize: '2rem', margin: 0 }}>
                        {score}/{total}
                    </p>
                </div>

                <button
                    onClick={() => setShowReview(!showReview)}
                    className="pixel-border"
                    style={{
                        padding: '10px 20px',
                        fontSize: '0.9rem',
                        backgroundColor: '#444',
                        color: '#fff',
                        cursor: 'pointer',
                        marginBottom: '1rem'
                    }}
                >
                    {showReview ? 'HIDE REVIEW' : 'REVIEW ANSWERS'}
                </button>

                {showReview && state?.questions && state?.answers && (
                    <div style={{ width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h3 style={{ borderBottom: '2px solid #666', paddingBottom: '0.5rem' }}>REVIEW ANSWERS</h3>
                        {state.questions.map((q, idx) => {
                            const userAnswer = state.answers.find(a => a.questionId === q.id);
                            const isCorrect = userAnswer?.correct;
                            return (
                                <div key={q.id} style={{
                                    border: '1px solid #444',
                                    padding: '0.5rem',
                                    backgroundColor: isCorrect ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)'
                                }}>
                                    <div style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '0.2rem' }}>Q{idx + 1}: {q.question}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                                        <span style={{ color: isCorrect ? 'var(--color-primary)' : 'red' }}>
                                            YOU: {q.options[userAnswer?.answer]} ({userAnswer?.answer})
                                        </span>
                                        {!isCorrect && (
                                            <span style={{ color: 'var(--color-primary)' }}>
                                                ANS: {q.options[q.answer]} ({q.answer})
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}


                {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>* SCORE SUBMISSION FAILED</p>}

                <button
                    onClick={() => navigate('/')}
                    className="pixel-border"
                    style={{
                        marginTop: '1rem',
                        padding: '1rem 2rem',
                        fontSize: '1rem',
                        backgroundColor: 'var(--color-primary)',
                        border: '4px solid #000',
                        cursor: 'pointer',
                        fontFamily: 'inherit'
                    }}
                >
                    PLAY AGAIN
                </button>
            </div>
        </Layout>
    );
};

export default Result;
