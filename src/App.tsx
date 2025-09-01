import { useState, useEffect, useRef } from 'react';
import TwinklingStar from './Components/TwinklingStar';
import './styles.css';

function App() {
    const starCount = 250;
    const starPositions = useRef<{ x: number; y: number }[]>([]);
    const [twinklingStarIndex, setTwinklingStarIndex] = useState<number | null>(null);
    const [isPortfolioOpen, setIsPortfolioOpen] = useState<boolean>(false);
    const [fadeOutBtn, setFadeOutBtn] = useState<boolean>(false);

    if (starPositions.current.length === 0) {
        for (let i = 0; i < starCount; i++) {
            starPositions.current.push({
                x: Math.floor(Math.random() * window.innerWidth - 20),
                y: Math.floor(Math.random() * window.innerHeight - 20),
            });
        }
    }

    useEffect(() => {
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * starCount);
            setTwinklingStarIndex(randomIndex);
        }, 500);

        return () => clearInterval(interval);
    }, [starCount]);

    return (
        <div className="bg-black vh-100 d-flex">
            {starPositions.current.map((pos, i) => (
                <TwinklingStar 
                    key={`star-${i}`} 
                    position={pos}
                    twinkle={twinklingStarIndex === i}
                />
            ))}
            
            {isPortfolioOpen ? 
                <div>
                     <div className="p-5 h-100 d-flex">
                        <div className="card slide-in glass p-5 flex-grow-1  rounded-5">
                            <h2 className="card-title text-white">Emerson Frasure</h2>
                        </div>
                    </div>
                </div>
                :
                <div className="d-flex flex-grow-1 justify-content-center align-items-center">
                    <button
                        className={`btn glass fw-bold fs-2 text-white rounded-circle d-flex justify-content-center align-items-center${fadeOutBtn ? ' fade-out' : ''}`}
                        style={{ width: '200px', height: '200px' }}
                        onClick={() => {
                            setFadeOutBtn(true);
                            setTimeout(() => setIsPortfolioOpen(true), 100);
                        }}
                        disabled={fadeOutBtn}
                    >
                        <h2 style={{ width: '150px' }}>
                            Click To Explore
                        </h2>
                    </button>
                </div> 
            }
        </div>
    );
}

export default App
