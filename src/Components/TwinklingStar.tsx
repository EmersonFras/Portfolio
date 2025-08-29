import { useState, useEffect } from 'react'
import Star from './Star'

type TwinklingStarProps = {
    position: { x: number; y: number };
    twinkle: boolean;
};

function TwinklingStar({ position, twinkle}: TwinklingStarProps) {
    const [starSize, setStarSize] = useState<'none' | 'small' | 'medium' | 'large'>('none');
    const [isTwinkling, setIsTwinkling] = useState(false);

    useEffect(() => {
        if (!twinkle && !isTwinkling) return;
        setIsTwinkling(true);

        const sequence: ('none' | 'small' | 'medium' | 'large')[] = [
            'none',
            'small',
            'medium',
            'large',
            'large',
            'medium',
            'small',
            'none'
        ];
        let index = 0;
        const interval = setInterval(() => {
            setStarSize(sequence[index]);
            index++;

            if (index >= sequence.length) {
                clearInterval(interval);
                setIsTwinkling(false);
            }
        }, 300);

        return () => clearInterval(interval);
    }, [twinkle, isTwinkling]);

    return (
        <div>
            <Star size={starSize} position={position} />
        </div>
    )
}

export default TwinklingStar