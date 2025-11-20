import Grid from './components/Grid'
import Controls from './components/Controls';
import EntryPage from './components/EntryPage';
import HowToPlay from './components/HowToPlay';
import { useEffect, useState } from 'react';
import './App.css'
import { fetchPuzzle } from './fetchPuzzle';

function App() {
  const [currentPage, setCurrentPage] = useState('entry'); // 'entry', 'how-to-play', 'game'
       // board [0][0] = null
      const [board, setBoard] = useState(
        Array(9)
    .fill(null)
    .map(() => Array(9).fill(null)))

     // puzzle [0][0] = null
    const [puzzle, setPuzzle] = useState(
      Array(9)
    .fill(null)
    .map(() => Array(9).fill(null)))

         /*  Board
    [
    * [null, null, null,  ....x9] row: 0, col: 0-8
    * [null, null, null,  ....x9] row: 1, col:0-8
    * [null, null, null,  ....x9] row: 2, col: 0-8
    * 
    * 
    * 
    * 
    * [null, null, null,  ....x9] row: 8, col: 0-8
    ]
    */

    //[ROW, COLUMN] values
    const [selected, setSelected] = useState(null);
    const [error, setError] = useState('')

    useEffect(() => {
      if (currentPage === 'game') {
        fetchPuzzle(
          { setError,
      setStatus, 
      setPuzzle, 
      setSolution,
      setBoard,
      setSelected}
        )
      }
    }, [currentPage])
    //sloution state => holds the value of the grid but when it fully solved
    const [solution, setSolution] = useState(
      Array(9)
    .fill(null)
    .map(() => Array(9).fill(null))
    )

    const [status, setStatus] = useState()
    const [greenCount, setGreenCount] = useState(0)
      //Controls
      //handle check comparing the board to the solution
const handelCheck = () => {
  const flatBoard = board.flat();
  const flatSolution = solution.flat();
  
  if(flatBoard.every((cell, i) => cell === flatSolution[i])) {
setStatus('Correct')

let count = 0; 
const totalCells = 81;
const interval = setInterval(() => {
  count++;
  setGreenCount(count)
}, 30)
  } else {
setStatus('Incorrect, try again idiot')
  setGreenCount(0)
  }

  // Clear status after 3 seconds
  setTimeout(() => {
    setStatus(null);
  }, 2000);
}
const handelReset= () => {
  setBoard(puzzle.map((row) => [...row]));
  setStatus('')
  setSelected(null)
  setGreenCount(0)
}
const handelNewPuzzle = () => {
    setGreenCount(0)
    fetchPuzzle(
        { setError,
    setStatus, 
    setPuzzle, 
    setSolution,
    setBoard,
    setSelected}
      )
}


//Input handling
    const handleInput = (rIdx, cIdx, value) =>{
      if(value === "" || (value>= 1 && value <=9)) {
        setBoard((prev) => 
        prev.map((row, r) =>
        row.map((cell, c) =>{
          if(r === rIdx && c === cIdx) {
            return value ? parseInt(value) :null;
          }
          return cell
        })
        )
        )
      }
    }

  

  // Navigation handlers
  const handleStartGame = () => {
    setCurrentPage('game');
  };

  const handleHowToPlay = () => {
    setCurrentPage('how-to-play');
  };

  const handleBack = () => {
    setCurrentPage('entry');
  };

  // Render different pages based on currentPage state
  if (currentPage === 'entry') {
    return <EntryPage onStartGame={handleStartGame} onHowToPlay={handleHowToPlay} />;
  }

  if (currentPage === 'how-to-play') {
    return <HowToPlay onBack={handleBack} onStartGame={handleStartGame} />;
  }

  // Game page
  return (
    <div style={{textAlign:'center', width: '100%', maxWidth: '100%', boxSizing: 'border-box', overflowX: 'hidden'}}>
      <h1>Sudoku</h1>
      <Grid 
        board={board} 
        puzzle={puzzle}
        selected={selected}
        setSelected={setSelected}
        handleInput={handleInput}
        greenCount={greenCount}
      />
      <Controls 
        handelCheck={handelCheck}
        handelReset={handelReset}
        handelNewPuzzle={handelNewPuzzle}
      />

      {/* Conditional rendering */}
      {status && (
        <div className={`status ${status === 'Correct' ? 'correct' : 'incorrect'}`}>
          {status}
        </div>
      )}
      {error && (
        <div style={{marginTop: '16px', padding: '12px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '6px', display: 'block', maxWidth: '90%', marginBottom:'25px'}}>
          {error}
        </div>
      )}
      <div className='block m-4 p-5'>
        <button className="btn-primary" onClick={handleBack}>Back to Entry Page</button>
      </div>
    </div>
  )
}

export default App
