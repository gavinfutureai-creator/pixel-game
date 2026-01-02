import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { fetchQuestions, submitResult } from '../services/api';
import { getAvatarUrl } from '../utils/avatar';

const Game = () => {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [score, setScore] = useState(0);
    const [bossSeed, setBossSeed] = useState('');
    const [answers, setAnswers] = useState([]); // Track answers for submission
    const navigate = useNavigate();

    const playerId = localStorage.getItem('pixel_game_id');

    const loadedRef = React.useRef(false);

    useEffect(() => {
        if (!playerId) {
            navigate('/');
            return;
        }

        if (loadedRef.current) return;
        loadedRef.current = true;

        const loadGame = async () => {
            setLoading(true);
            try {
                const data = await fetchQuestions(playerId);
                setQuestions(data);
                setBossSeed(Math.random().toString(36).substring(7));
            } catch (err) {
                console.error("Game Load Error:", err);
                setQuestions({ error: err.message || "Unknown Error" });
            } finally {
                setLoading(false);
            }
        };

        loadGame();
    }, [playerId, navigate]);

    const handleAnswer = (selectedOption) => {
        const currentQuestion = questions[currentIndex];
        const isCorrect = selectedOption === currentQuestion.answer;

        if (isCorrect) {
            setScore(prev => prev + 1);
            // Simple visual feedback could go here
        }

        const newAnswers = [...answers, {
            questionId: currentQuestion.id,
            answer: selectedOption,
            correct: isCorrect
        }];
        setAnswers(newAnswers);

        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(prev => prev + 1);
            setBossSeed(Math.random().toString(36).substring(7)); // New boss/frame per question? Or keep same? Let's keep same for "Level" but maybe change expression if possible. Actually, let's just keep the boss static for the level or change it per question to be funny. Let's change it per question as "Mini Bosses".
        } else {
            finishGame(newAnswers, score + (isCorrect ? 1 : 0));
        }
    };

    const finishGame = async (finalAnswers, finalScore) => {
        setLoading(true);
        // Calculate final stats
        const resultData = {
            id: playerId,
            score: finalScore,
            totalQuestions: questions.length,
            answers: finalAnswers
        };

        try {
            await submitResult(resultData);
            navigate('/result', { state: { score: finalScore, total: questions.length, answers: finalAnswers, questions: questions } });
        } catch (error) {
            console.error("Submission failed", error);
            // Navigate anyway?
            navigate('/result', { state: { score: finalScore, total: questions.length, error: true, answers: finalAnswers, questions: questions } });
        }
    };

    if (loading) {
        return (
            <Layout>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
                    <h2 style={{ animation: 'blink 0.5s infinite' }}>LOADING...</h2>
                    <div style={{ fontSize: '0.8rem', color: '#666' }}>Fetching from GAS...</div>
                </div>
            </Layout>
        );
    }

    // Handle Error State specifically
    if (questions.error) {
        return (
            <Layout>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem', textAlign: 'center' }}>
                    <h2 style={{ color: 'red' }}>CONNECTION ERROR</h2>
                    <div className="pixel-border" style={{ padding: '10px', background: '#fff', color: 'red', maxWidth: '80%', wordBreak: 'break-word', fontSize: '0.8rem' }}>
                        {questions.error.toString()}
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className="pixel-border"
                        style={{ marginTop: '20px', padding: '10px', background: 'var(--color-primary)', cursor: 'pointer' }}
                    >
                        RETRY
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="pixel-border"
                        style={{ padding: '10px', background: '#ccc', cursor: 'pointer' }}
                    >
                        RETURN HOME
                    </button>
                </div>
            </Layout>
        )
    }

    if (questions.length === 0) {
        return (
            <Layout>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <h2>NO QUESTIONS FOUND</h2>
                    <button
                        onClick={() => navigate('/')}
                        className="pixel-border"
                        style={{ marginTop: '20px', padding: '10px', background: 'var(--color-primary)', cursor: 'pointer' }}
                    >
                        RETURN HOME
                    </button>
                </div>
            </Layout>
        )
    }

    const currentQuestion = questions[currentIndex];

    return (
        <Layout>
            {/* Header Stats */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '4px solid #000', paddingBottom: '0.5rem' }}>
                <div>ID: {playerId}</div>
                <div>SCORE: {score.toString().padStart(3, '0')}</div>
                <div>STAGE: {currentIndex + 1}/{questions.length}</div>
            </div>

            {/* Main Game Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                {/* Boss Area */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#444',
                    position: 'relative',
                    border: '4px solid #000'
                }}>
                    <img
                        src={getAvatarUrl(bossSeed)}
                        alt="Boss"
                        style={{ width: '120px', height: '120px', imageRendering: 'pixelated' }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: '10px',
                        width: '80%',
                        height: '10px',
                        background: '#000',
                        border: '2px solid #fff'
                    }}>
                        <div style={{
                            width: '100%', // Could animate this based on time?
                            height: '100%',
                            background: 'red'
                        }} />
                    </div>
                </div>

                {/* Question Area */}
                <div className="pixel-border" style={{
                    backgroundColor: '#fff',
                    color: '#000',
                    padding: '1rem',
                    minHeight: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center'
                }}>
                    {currentQuestion.question}
                </div>

                {/* Options */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {Object.entries(currentQuestion.options).map(([key, value]) => (
                        <button
                            key={key}
                            onClick={() => handleAnswer(key)}
                            className="pixel-border"
                            style={{
                                backgroundColor: '#000',
                                color: '#fff',
                                padding: '1rem',
                                cursor: 'pointer',
                                textAlign: 'left',
                                fontSize: '0.8rem',
                                fontFamily: 'inherit'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000'}
                        >
                            {key}: {value}
                        </button>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Game;
