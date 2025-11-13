// Tic Tac Toe Game with Canvas API
class TicTacToe {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.gridSize = 3;
        this.winLength = 3;
        this.board = [];
        this.currentPlayer = 'X';
        this.gameOver = false;
        this.scores = { X: 0, O: 0, draw: 0 };
        this.animationFrame = null;
        this.cellSize = 0;
        this.padding = 20;
        this.lineWidth = 3;

        // Animation properties
        this.animations = [];
        this.winLine = null;

        this.init();
    }

    init() {
        this.setupCanvas();
        this.loadScores();
        this.loadHighScores();
        this.updateScoreDisplay();
        this.updateHighScoresDisplay();
        this.setupEventListeners();
        this.resetGame();
    }

    setupCanvas() {
        const container = this.canvas.parentElement;
        const size = Math.min(container.clientWidth, 600);
        this.canvas.width = size;
        this.canvas.height = size;
        this.cellSize = (size - this.padding * 2) / this.gridSize;
    }

    setupEventListeners() {
        // Mouse events
        this.canvas.addEventListener('click', (e) => this.handleClick(e));

        // Touch events for mobile
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            this.handleMove(x, y);
        }, { passive: false });

        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
        }, { passive: false });

        // Settings events
        document.getElementById('gridSize').addEventListener('change', (e) => {
            this.gridSize = parseInt(e.target.value);
            this.updateWinLengthOptions();
            this.setupCanvas();
            this.resetGame();
        });

        document.getElementById('winLength').addEventListener('change', (e) => {
            this.winLength = parseInt(e.target.value);
        });

        // Button events
        document.getElementById('resetBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('clearScoreBtn').addEventListener('click', () => this.clearScores());

        // Window resize
        window.addEventListener('resize', () => {
            this.setupCanvas();
            this.draw();
        });
    }

    updateWinLengthOptions() {
        const winLengthSelect = document.getElementById('winLength');
        const currentValue = parseInt(winLengthSelect.value);
        winLengthSelect.innerHTML = '';

        for (let i = 3; i <= Math.min(this.gridSize, 6); i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `${i} berturut-turut`;
            winLengthSelect.appendChild(option);
        }

        // Set to previous value or max available
        const newValue = Math.min(currentValue, this.gridSize);
        winLengthSelect.value = newValue;
        this.winLength = newValue;
    }

    handleClick(e) {
        if (this.gameOver) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.handleMove(x, y);
    }

    handleMove(x, y) {
        if (this.gameOver) return;

        const col = Math.floor((x - this.padding) / this.cellSize);
        const row = Math.floor((y - this.padding) / this.cellSize);

        if (row >= 0 && row < this.gridSize && col >= 0 && col < this.gridSize) {
            if (!this.board[row][col]) {
                this.makeMove(row, col);
            }
        }
    }

    makeMove(row, col) {
        this.board[row][col] = this.currentPlayer;

        // Add animation for the new symbol
        this.addSymbolAnimation(row, col, this.currentPlayer);

        // Check for winner
        const winner = this.checkWinner(row, col);

        if (winner) {
            this.endGame(winner);
        } else if (this.isBoardFull()) {
            this.endGame('draw');
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateCurrentPlayerDisplay();
        }

        this.draw();
    }

    checkWinner(lastRow, lastCol) {
        const player = this.board[lastRow][lastCol];
        const directions = [
            [[0, 1], [0, -1]],   // Horizontal
            [[1, 0], [-1, 0]],   // Vertical
            [[1, 1], [-1, -1]],  // Diagonal \
            [[1, -1], [-1, 1]]   // Diagonal /
        ];

        for (const [dir1, dir2] of directions) {
            let count = 1;
            const cells = [[lastRow, lastCol]];

            // Check in first direction
            let r = lastRow + dir1[0];
            let c = lastCol + dir1[1];
            while (r >= 0 && r < this.gridSize && c >= 0 && c < this.gridSize &&
                   this.board[r][c] === player) {
                count++;
                cells.push([r, c]);
                r += dir1[0];
                c += dir1[1];
            }

            // Check in opposite direction
            r = lastRow + dir2[0];
            c = lastCol + dir2[1];
            while (r >= 0 && r < this.gridSize && c >= 0 && c < this.gridSize &&
                   this.board[r][c] === player) {
                count++;
                cells.unshift([r, c]);
                r += dir2[0];
                c += dir2[1];
            }

            if (count >= this.winLength) {
                this.winLine = {
                    start: cells[0],
                    end: cells[cells.length - 1],
                    progress: 0
                };
                return player;
            }
        }

        return null;
    }

    isBoardFull() {
        return this.board.every(row => row.every(cell => cell !== null));
    }

    endGame(result) {
        this.gameOver = true;

        if (result === 'draw') {
            this.scores.draw++;
            this.showMessage('Seri! 🤝');
        } else {
            this.scores[result]++;
            this.showMessage(`Pemain ${result} Menang! 🎉`);
            this.saveHighScore(result);
        }

        this.saveScores();
        this.updateScoreDisplay();
        this.updateHighScoresDisplay();

        // Animate win line
        if (this.winLine) {
            this.animateWinLine();
        }
    }

    showMessage(message) {
        const overlay = document.getElementById('gameOverlay');
        const messageElement = document.getElementById('gameMessage');
        messageElement.textContent = message;
        overlay.classList.add('show');
    }

    hideMessage() {
        const overlay = document.getElementById('gameOverlay');
        overlay.classList.remove('show');
    }

    resetGame() {
        this.board = Array(this.gridSize).fill(null).map(() => Array(this.gridSize).fill(null));
        this.currentPlayer = 'X';
        this.gameOver = false;
        this.animations = [];
        this.winLine = null;
        this.hideMessage();
        this.updateCurrentPlayerDisplay();
        this.setupCanvas();
        this.draw();
    }

    clearScores() {
        if (confirm('Apakah Anda yakin ingin menghapus semua skor?')) {
            this.scores = { X: 0, O: 0, draw: 0 };
            localStorage.removeItem('ticTacToeScores');
            localStorage.removeItem('ticTacToeHighScores');
            this.updateScoreDisplay();
            this.updateHighScoresDisplay();
        }
    }

    updateCurrentPlayerDisplay() {
        document.getElementById('currentPlayer').textContent = this.currentPlayer;
    }

    updateScoreDisplay() {
        document.getElementById('scoreX').textContent = this.scores.X;
        document.getElementById('scoreO').textContent = this.scores.O;
        document.getElementById('scoreDraw').textContent = this.scores.draw;
    }

    // LocalStorage functions
    saveScores() {
        localStorage.setItem('ticTacToeScores', JSON.stringify(this.scores));
    }

    loadScores() {
        const saved = localStorage.getItem('ticTacToeScores');
        if (saved) {
            this.scores = JSON.parse(saved);
        }
    }

    saveHighScore(winner) {
        const highScores = this.getHighScores();
        highScores.push({
            winner: winner,
            date: new Date().toISOString(),
            gridSize: this.gridSize,
            winLength: this.winLength
        });

        // Keep only last 10 scores
        const trimmed = highScores.slice(-10);
        localStorage.setItem('ticTacToeHighScores', JSON.stringify(trimmed));
    }

    getHighScores() {
        const saved = localStorage.getItem('ticTacToeHighScores');
        return saved ? JSON.parse(saved) : [];
    }

    loadHighScores() {
        // This method is called on init
    }

    updateHighScoresDisplay() {
        const highScores = this.getHighScores();
        const container = document.getElementById('highScoresList');

        if (highScores.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #999;">Belum ada high scores</p>';
            return;
        }

        container.innerHTML = highScores
            .reverse()
            .map(score => {
                const date = new Date(score.date);
                const dateStr = date.toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                return `
                    <div class="high-score-item">
                        <div>
                            <span class="winner">Pemain ${score.winner} menang</span>
                            <span style="margin-left: 10px; font-size: 0.85rem; color: #aaa;">
                                (${score.gridSize}x${score.gridSize}, ${score.winLength} menang)
                            </span>
                        </div>
                        <div class="date">${dateStr}</div>
                    </div>
                `;
            })
            .join('');
    }

    // Canvas drawing functions
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawGrid();
        this.drawSymbols();

        if (this.winLine) {
            this.drawWinLine();
        }
    }

    drawGrid() {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = this.lineWidth;
        this.ctx.lineCap = 'round';

        // Draw vertical lines
        for (let i = 1; i < this.gridSize; i++) {
            const x = this.padding + i * this.cellSize;
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.padding);
            this.ctx.lineTo(x, this.canvas.height - this.padding);
            this.ctx.stroke();
        }

        // Draw horizontal lines
        for (let i = 1; i < this.gridSize; i++) {
            const y = this.padding + i * this.cellSize;
            this.ctx.beginPath();
            this.ctx.moveTo(this.padding, y);
            this.ctx.lineTo(this.canvas.width - this.padding, y);
            this.ctx.stroke();
        }
    }

    drawSymbols() {
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                const symbol = this.board[row][col];
                if (symbol) {
                    const x = this.padding + col * this.cellSize + this.cellSize / 2;
                    const y = this.padding + row * this.cellSize + this.cellSize / 2;

                    // Check if there's an animation for this cell
                    const animation = this.animations.find(
                        a => a.row === row && a.col === col && a.progress < 1
                    );

                    if (animation) {
                        this.drawSymbolAnimated(x, y, symbol, animation.progress);
                        animation.progress += 0.1;
                    } else {
                        this.drawSymbol(x, y, symbol, 1);
                    }
                }
            }
        }

        // Continue animation if needed
        if (this.animations.some(a => a.progress < 1)) {
            requestAnimationFrame(() => this.draw());
        }
    }

    drawSymbol(x, y, symbol, scale = 1) {
        const size = this.cellSize * 0.3 * scale;
        this.ctx.lineWidth = this.cellSize * 0.08;
        this.ctx.lineCap = 'round';

        if (symbol === 'X') {
            this.ctx.strokeStyle = '#667eea';
            this.ctx.beginPath();
            this.ctx.moveTo(x - size, y - size);
            this.ctx.lineTo(x + size, y + size);
            this.ctx.moveTo(x + size, y - size);
            this.ctx.lineTo(x - size, y + size);
            this.ctx.stroke();
        } else if (symbol === 'O') {
            this.ctx.strokeStyle = '#f093fb';
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    }

    drawSymbolAnimated(x, y, symbol, progress) {
        const size = this.cellSize * 0.3;
        this.ctx.lineWidth = this.cellSize * 0.08;
        this.ctx.lineCap = 'round';

        if (symbol === 'X') {
            this.ctx.strokeStyle = '#667eea';

            // First line
            if (progress <= 0.5) {
                const p = progress * 2;
                this.ctx.beginPath();
                this.ctx.moveTo(x - size, y - size);
                this.ctx.lineTo(
                    x - size + (size * 2) * p,
                    y - size + (size * 2) * p
                );
                this.ctx.stroke();
            } else {
                // First line complete
                this.ctx.beginPath();
                this.ctx.moveTo(x - size, y - size);
                this.ctx.lineTo(x + size, y + size);
                this.ctx.stroke();

                // Second line
                const p = (progress - 0.5) * 2;
                this.ctx.beginPath();
                this.ctx.moveTo(x + size, y - size);
                this.ctx.lineTo(
                    x + size - (size * 2) * p,
                    y - size + (size * 2) * p
                );
                this.ctx.stroke();
            }
        } else if (symbol === 'O') {
            this.ctx.strokeStyle = '#f093fb';
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2 * progress);
            this.ctx.stroke();
        }
    }

    addSymbolAnimation(row, col, symbol) {
        this.animations.push({
            row,
            col,
            symbol,
            progress: 0
        });
    }

    drawWinLine() {
        if (!this.winLine || this.winLine.progress >= 1) return;

        const [startRow, startCol] = this.winLine.start;
        const [endRow, endCol] = this.winLine.end;

        const startX = this.padding + startCol * this.cellSize + this.cellSize / 2;
        const startY = this.padding + startRow * this.cellSize + this.cellSize / 2;
        const endX = this.padding + endCol * this.cellSize + this.cellSize / 2;
        const endY = this.padding + endRow * this.cellSize + this.cellSize / 2;

        const currentX = startX + (endX - startX) * this.winLine.progress;
        const currentY = startY + (endY - startY) * this.winLine.progress;

        this.ctx.strokeStyle = '#4ade80';
        this.ctx.lineWidth = this.cellSize * 0.1;
        this.ctx.lineCap = 'round';
        this.ctx.shadowBlur = 20;
        this.ctx.shadowColor = '#4ade80';

        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        this.ctx.lineTo(currentX, currentY);
        this.ctx.stroke();

        this.ctx.shadowBlur = 0;
    }

    animateWinLine() {
        const animate = () => {
            if (this.winLine.progress < 1) {
                this.winLine.progress += 0.05;
                this.draw();
                requestAnimationFrame(animate);
            }
        };
        animate();
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new TicTacToe();

    // Make game accessible globally for debugging
    window.game = game;
});

// Service Worker for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker not available, that's okay
        });
    });
}
