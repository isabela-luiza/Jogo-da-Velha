import { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function Cell({ value, onClick, highlight }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 96,
        height: 96,
        fontSize: 36,
        fontWeight: "bold",
        fontFamily: "'Courier New', monospace",
        border: highlight ? "2.5px solid #a3e635" : "2px solid #334155",
        background: highlight ? "#1a2e05" : "#0f172a",
        color: value === "X" ? "#38bdf8" : "#f472b6",
        cursor: value ? "default" : "pointer",
        transition: "all 0.15s ease",
        boxShadow: highlight ? "0 0 18px #a3e63566" : "inset 0 1px 4px #00000066",
        borderRadius: 8,
      }}
    >
      {value ?? ""}
    </button>
  );
}

function Board({ squares, xIsNext, onPlay }) {
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo?.winner ?? null;
  const winningLine = winnerInfo?.line ?? [];
  const isDraw = !winner && squares.every((v) => v !== null);

  function handleClick(i) {
    if (winnerInfo || squares[i]) return;
    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    onPlay(next);
  }

  const statusText = winner
    ? `🏆 Jogador ${winner} venceu!`
    : isDraw
      ? "🤝 Empate!"
      : `Próximo: ${xIsNext ? "X" : "O"}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{
        fontSize: 18,
        fontWeight: 600,
        color: winner ? "#a3e635" : isDraw ? "#facc15" : "#94a3b8",
        letterSpacing: 1,
        minHeight: 28,
      }}>
        {statusText}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 96px)", gap: 8 }}>
        {squares.map((v, i) => (
          <Cell
            key={i}
            value={v}
            onClick={() => handleClick(i)}
            highlight={winningLine.includes(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function reset() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#020617",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: 40,
      fontFamily: "'Courier New', monospace",
    }}>
      <h1 style={{
        fontSize: 48,
        fontWeight: 900,
        color: "#f8fafc",
        letterSpacing: 4,
        marginBottom: 40,
        textTransform: "uppercase",
        textShadow: "0 0 30px #38bdf840",
      }}>
        Jogo da Velha
      </h1>

      <div style={{ display: "flex", flexDirection: "row", gap: 40, flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <Board squares={currentSquares} xIsNext={xIsNext} onPlay={handlePlay} />
          <button
            onClick={reset}
            style={{
              padding: "10px 28px",
              background: "transparent",
              border: "2px solid #475569",
              color: "#94a3b8",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              fontFamily: "'Courier New', monospace",
              letterSpacing: 2,
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => {
              e.target.style.borderColor = "#38bdf8";
              e.target.style.color = "#38bdf8";
            }}
            onMouseLeave={e => {
              e.target.style.borderColor = "#475569";
              e.target.style.color = "#94a3b8";
            }}
          >
            Recomeçar
          </button>
        </div>

        <div style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 16,
          padding: "24px 32px",
          minWidth: 200,
          maxHeight: 360,
          overflowY: "auto",
        }}>
          <h2 style={{
            color: "#475569",
            fontSize: 12,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: 16,
            textAlign: "center",
          }}>
            Histórico
          </h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            {history.map((_, move) => (
              <li key={move} style={{ textAlign: "center" }}>
                {move === currentMove ? (
                  <span style={{ color: "#a3e635", fontSize: 13 }}>
                    Jogada {move}
                  </span>
                ) : (
                  <button
                    onClick={() => jumpTo(move)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#38bdf8",
                      cursor: "pointer",
                      fontSize: 13,
                      fontFamily: "'Courier New', monospace",
                      textDecoration: "underline",
                    }}
                  >
                    Ir para jogada {move}
                  </button>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}