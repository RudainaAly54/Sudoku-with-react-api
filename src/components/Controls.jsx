import React from "react";

const Controls = ({handelCheck, handelReset, handelNewPuzzle}) => {
    return(
        <>
        <div style={{
            margin: 'clamp(10px, 3vw, 20px)', 
            display: 'flex', 
            gap: 'clamp(8px, 2vw, 12px)', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            padding: '0 0.5rem'
        }}>
            <button onClick={handelCheck}>Check</button>
            <button onClick={handelReset}>Reset</button>
            <button onClick={handelNewPuzzle}>New Puzzle</button>
        </div>
        
        </>
    )
}

export default Controls