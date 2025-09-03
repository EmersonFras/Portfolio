import { useState, useEffect, useRef } from 'react';
import TwinklingStar from './TwinklingStar';

function NightSky() {
    const starCount = 500;
    const starPositions = useRef<{ x: number; y: number }[]>([]);
    const [twinklingStarIndex, setTwinklingStarIndex] = useState<number | null>(null);

    if (starPositions.current.length === 0) {
        for (let i = 0; i < starCount; i++) {
            starPositions.current.push({
                x: Math.floor(Math.random() * window.innerWidth * 2),
                y: Math.floor(Math.random() * window.innerHeight * 2),
            });
        }
    }

    useEffect(() => {
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * starCount);
            const pos = starPositions.current[randomIndex];
            if (
                pos.x >= 0 && pos.x <= window.innerWidth &&
                pos.y >= 0 && pos.y <= window.innerHeight
            ) {
                setTwinklingStarIndex(randomIndex);
            }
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