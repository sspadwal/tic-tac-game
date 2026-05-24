import { useMemo, useState } from 'react'
import './App.css'

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinningLine(board) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line
    }
  }
  return null
}

function Square({ value, onClick, isWinning }) {
  return (
    <button
      type="button"
      className={`square ${value ? value.toLowerCase() : ''} ${isWinning ? 'highlight' : ''}`}
      onClick={onClick}
      aria-label={value ? `Square ${value}` : 'Empty square'}
    >
      {value}
    </button>
  )
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')

  const winningLine = useMemo(() => getWinningLine(board), [board])
  const winner = winningLine ? board[winningLine[0]] : null
  const isDraw = !winner && board.every(Boolean)

  const handleSquareClick = index => {
    if (board[index] || winner) {
      return
    }

    const nextBoard = [...board]
    nextBoard[index] = currentPlayer
    setBoard(nextBoard)
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
  }

  const statusLabel = winner
    ? `Winner: ${winner}`
    : isDraw
    ? 'Draw — no winner'
    : `Next turn: ${currentPlayer}`

  return (
    <div className="app-shell">
      <div className="game-card">
        <header className="game-header">
          <div>
            <p className="eyebrow">Tic Tac Toe</p>
            <h1>Play with a friend</h1>
          </div>
          <button className="reset-button" type="button" onClick={resetGame}>
            Reset game
          </button>
        </header>

        <div className="status-panel">
          <div className={`status-badge ${winner ? 'win' : isDraw ? 'draw' : 'play'}`}>
            {statusLabel}
          </div>
          <p className="support-text">
            {winner
              ? `Player ${winner} wins! Tap reset to play again.`
              : isDraw
              ? 'The board is full and no one has three in a row.'
              : `Player ${currentPlayer} goes next.`}
          </p>
        </div>

        <div className="board" role="grid" aria-label="Tic Tac Toe board">
          {board.map((value, index) => (
            <Square
              key={index}
              value={value}
              onClick={() => handleSquareClick(index)}
              isWinning={!!winningLine?.includes(index)}
            />
          ))}
        </div>

        <div className="legend-row">
          <div className="legend-item">
            <span className="legend-dot x-dot" /> X begins first
          </div>
          <div className="legend-item">
            <span className="legend-dot o-dot" /> O plays second
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
