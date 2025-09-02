import { useState, useEffect, useRef } from 'react';
import TwinklingStar from './TwinklingStar';

function NightSky() {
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
        <>
            {starPositions.current.map((pos, i) => (
                <TwinklingStar 
                    key={`star-${i}`} 
                    position={pos}
                    twinkle={twinklingStarIndex === i}
                />
            ))}
        </>
    )
}

export default NightSky