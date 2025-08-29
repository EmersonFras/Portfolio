import type { JSX } from "react";

export type StarSize = "none" | "small" | "medium" | "large";

export type StarProps = {
    position: { x: number; y: number };
    size: StarSize;
};

function Star({ position, size }: StarProps): JSX.Element {
    const starSize = 5;
        
    const smallRingOffsets = [
        { x: starSize, y: 0 },   // right
        { x: -starSize, y: 0 },  // left
        { x: 0, y: starSize },   // down
        { x: 0, y: -starSize },  // up
    ];

    const mediumRingOffsets = [
        { x: starSize * 2, y: 0 },     // right
        { x: -starSize * 2, y: 0 },    // left
        { x: starSize, y: starSize },  // down-right
        { x: -starSize, y: starSize }, // down-left
        { x: starSize, y: -starSize }, // up-right
        { x: -starSize, y: -starSize },// up-left
        { x: 0, y: starSize * 2 },     // down
        { x: 0, y: -starSize * 2 },    // up
    ];

    const largeRingOffsets = [
        { x: starSize * 3, y: 0 },     // right
        { x: -starSize * 3, y: 0 },    // left
        { x: starSize * 2, y: starSize * 2 },  // down-right
        { x: -starSize * 2, y: starSize * 2 }, // down-left
        { x: starSize * 2, y: -starSize * 2 }, // up-right
        { x: -starSize * 2, y: -starSize * 2 },// up-left
        { x: 0, y: starSize * 3 },     // down
        { x: 0, y: -starSize * 3 },    // up
    ]

    let smallRing: JSX.Element[] = [];
    let mediumRing: JSX.Element[] = [];
    let largeRing: JSX.Element[] = [];

    if (size != "none") {
        smallRing = smallRingOffsets.map((offset, index) => (
            <div key={`small-ring-${index}`} 
                style={{
                    position: 'absolute',
                    left: position.x + offset.x,
                    top: position.y + offset.y,
                    width: '5px',
                    height: '5px',
                }}
                className="bg-white opacity-75" 
            />
        ));

        if (size == "medium" || size == "large") {
            mediumRing = mediumRingOffsets.map((offset, index) => (
                <div key={`medium-ring-${index}`} 
                    style={{
                        position: 'absolute',
                        left: position.x + offset.x,
                        top: position.y + offset.y,
                        width: '5px',
                        height: '5px',
                    }}
                    className="bg-white opacity-50" 
                />
            ));
        }

        if (size == "large") {
            largeRing = largeRingOffsets.map((offset, index) => (
                <div key={`large-ring-${index}`} 
                    style={{
                        position: 'absolute',
                        left: position.x + offset.x,
                        top: position.y + offset.y,
                        width: '5px',
                        height: '5px',
                    }}
                    className="bg-white opacity-25" 
                />
            ));
        }
    }

    


    return (
        <>
            <div
                style={{
                    position: 'absolute',
                    left: position.x,
                    top: position.y,
                    width: '5px',
                    height: '5px',
                }}
                className="bg-white"
            />
            {smallRing}
            {mediumRing}
            {largeRing}
        </>
    )
}

export default Star