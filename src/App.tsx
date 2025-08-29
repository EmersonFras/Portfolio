import { useState, useEffect, useRef } from 'react';
import TwinklingStar from './Components/TwinklingStar';
import './styles.css';

function App() {
    const starCount = 250;
    const starPositions = useRef<{ x: number; y: number }[]>([]);
    const [twinklingStarIndex, setTwinklingStarIndex] = useState<number | null>(null);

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
        <div className="bg-black vh-100 vw-100">
            {starPositions.current.map((pos, i) => (
                <TwinklingStar 
                    key={`star-${i}`} 
                    position={pos}
                    twinkle={twinklingStarIndex === i}
                />
            ))}
        </div>
    );
}

export default App
