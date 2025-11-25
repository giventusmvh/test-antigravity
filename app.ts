// TypeScript Hello World Application

interface AppState {
    clickCount: number;
    colors: string[];
    currentColorIndex: number;
}

class HelloWorldApp {
    private state: AppState;
    private greetingElement: HTMLElement | null;
    private subtitleElement: HTMLElement | null;
    private clickCountElement: HTMLElement | null;
    private timeElement: HTMLElement | null;
    private changeColorBtn: HTMLElement | null;
    private animateBtn: HTMLElement | null;

    constructor() {
        this.state = {
            clickCount: 0,
            colors: [
                'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
            ],
            currentColorIndex: 0,
        };

        // Get DOM elements
        this.greetingElement = document.getElementById('greeting');
        this.subtitleElement = document.getElementById('subtitle');
        this.clickCountElement = document.getElementById('clickCount');
        this.timeElement = document.getElementById('currentTime');
        this.changeColorBtn = document.getElementById('changeColorBtn');
        this.animateBtn = document.getElementById('animateBtn');

        this.init();
    }

    private init(): void {
        this.setupEventListeners();
        this.updateTime();
        this.startClock();
        this.logWelcomeMessage();
    }

    private setupEventListeners(): void {
        this.changeColorBtn?.addEventListener('click', () => this.handleColorChange());
        this.animateBtn?.addEventListener('click', () => this.handleAnimate());
    }

    private handleColorChange(): void {
        this.state.clickCount++;
        this.state.currentColorIndex = (this.state.currentColorIndex + 1) % this.state.colors.length;

        if (this.greetingElement) {
            this.greetingElement.style.background = this.state.colors[this.state.currentColorIndex];
            this.greetingElement.style.backgroundClip = 'text';
            this.greetingElement.style.webkitBackgroundClip = 'text';
            this.greetingElement.style.webkitTextFillColor = 'transparent';
            this.greetingElement.style.backgroundSize = '200% 200%';
        }

        this.updateClickCount();
        this.addAnimation(this.greetingElement, 'pulse');
    }

    private handleAnimate(): void {
        this.state.clickCount++;
        this.updateClickCount();
        this.addAnimation(this.greetingElement, 'shake');

        // Change subtitle text with animation
        if (this.subtitleElement) {
            const messages = [
                'Built with TypeScript & Modern Web Technologies',
                'Featuring Beautiful Gradients & Animations',
                'Responsive Design for All Devices',
                'Interactive & Engaging User Experience',
                'Premium Quality Web Development',
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            this.subtitleElement.style.opacity = '0';

            setTimeout(() => {
                if (this.subtitleElement) {
                    this.subtitleElement.textContent = randomMessage;
                    this.subtitleElement.style.opacity = '1';
                }
            }, 300);
        }
    }

    private addAnimation(element: HTMLElement | null, animationClass: string): void {
        if (!element) return;

        element.classList.add(animationClass);
        setTimeout(() => {
            element.classList.remove(animationClass);
        }, 500);
    }

    private updateClickCount(): void {
        if (this.clickCountElement) {
            this.clickCountElement.textContent = this.state.clickCount.toString();
        }
    }

    private updateTime(): void {
        if (this.timeElement) {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
            });
            this.timeElement.textContent = timeString;
        }
    }

    private startClock(): void {
        setInterval(() => this.updateTime(), 1000);
    }

    private logWelcomeMessage(): void {
        console.log('%c🎉 Hello World! 🎉', 'font-size: 24px; font-weight: bold; color: #667eea;');
        console.log('%cWelcome to this TypeScript-powered web application!', 'font-size: 14px; color: #764ba2;');
        console.log('%cFeatures:', 'font-size: 16px; font-weight: bold; color: #f5576c;');
        console.log('✨ TypeScript for type safety');
        console.log('🎨 Modern CSS with gradients and animations');
        console.log('📱 Responsive design');
        console.log('⚡ Interactive elements');
    }

    public getState(): AppState {
        return { ...this.state };
    }
}

// Tic Tac Toe Game
type Player = 'X' | 'O' | null;

interface GameState {
    board: Player[];
    currentPlayer: Player;
    isGameOver: boolean;
    winner: Player;
    winningLine: number[] | null;
    scores: {
        X: number;
        O: number;
        draws: number;
    };
}

class TicTacToeGame {
    private state: GameState;
    private cells: NodeListOf<HTMLElement>;
    private statusElement: HTMLElement | null;
    private resetBtn: HTMLElement | null;
    private scoreXElement: HTMLElement | null;
    private scoreOElement: HTMLElement | null;
    private scoreDrawElement: HTMLElement | null;

    private readonly winPatterns: number[][] = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    constructor() {
        this.state = {
            board: Array(9).fill(null),
            currentPlayer: 'X',
            isGameOver: false,
            winner: null,
            winningLine: null,
            scores: {
                X: 0,
                O: 0,
                draws: 0
            }
        };

        this.cells = document.querySelectorAll('.cell');
        this.statusElement = document.getElementById('gameStatus');
        this.resetBtn = document.getElementById('resetBtn');
        this.scoreXElement = document.getElementById('scoreX');
        this.scoreOElement = document.getElementById('scoreO');
        this.scoreDrawElement = document.getElementById('scoreDraw');

        this.init();
    }

    private init(): void {
        this.setupEventListeners();
        this.updateScoreDisplay();
    }

    private setupEventListeners(): void {
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
        });

        this.resetBtn?.addEventListener('click', () => this.resetGame());
    }

    private handleCellClick(index: number): void {
        if (this.state.board[index] || this.state.isGameOver) return;

        // Make move
        this.state.board[index] = this.state.currentPlayer;
        const cell = this.cells[index];
        cell.textContent = this.state.currentPlayer;
        if (this.state.currentPlayer) {
            cell.classList.add('taken', `player-${this.state.currentPlayer.toLowerCase()}`);
        }


        // Check for winner
        const winningLine = this.checkWinner();
        if (winningLine) {
            this.handleWin(winningLine);
            return;
        }

        // Check for draw
        if (this.state.board.every(cell => cell !== null)) {
            this.handleDraw();
            return;
        }

        // Switch player
        this.state.currentPlayer = this.state.currentPlayer === 'X' ? 'O' : 'X';
        this.updateStatus();
    }

    private checkWinner(): number[] | null {
        for (const pattern of this.winPatterns) {
            const [a, b, c] = pattern;
            if (
                this.state.board[a] &&
                this.state.board[a] === this.state.board[b] &&
                this.state.board[a] === this.state.board[c]
            ) {
                return pattern;
            }
        }
        return null;
    }

    private handleWin(winningLine: number[]): void {
        this.state.isGameOver = true;
        this.state.winner = this.state.currentPlayer;
        this.state.winningLine = winningLine;

        // Update scores
        if (this.state.winner === 'X') {
            this.state.scores.X++;
        } else {
            this.state.scores.O++;
        }
        this.updateScoreDisplay();

        // Highlight winning cells
        winningLine.forEach(index => {
            this.cells[index].classList.add('winning-cell');
        });

        // Update status
        if (this.statusElement) {
            this.statusElement.textContent = `🎉 Player ${this.state.winner} Wins! 🎉`;
            this.statusElement.classList.add('winner');
        }

        // Trigger celebration animations
        this.celebrateWin();
    }

    private handleDraw(): void {
        this.state.isGameOver = true;
        this.state.scores.draws++;
        this.updateScoreDisplay();

        if (this.statusElement) {
            this.statusElement.textContent = "It's a Draw! 🤝";
            this.statusElement.classList.add('winner');
        }
    }

    private celebrateWin(): void {
        // Create confetti
        this.createConfetti();

        // Create fireworks
        setTimeout(() => this.createFireworks(), 300);

        // Show victory banner
        setTimeout(() => this.showVictoryBanner(), 500);
    }

    private createConfetti(): void {
        const colors = [
            'linear-gradient(135deg, #667eea, #764ba2)',
            'linear-gradient(135deg, #f093fb, #f5576c)',
            'linear-gradient(135deg, #4facfe, #00f2fe)',
            'linear-gradient(135deg, #43e97b, #38f9d7)',
            'linear-gradient(135deg, #fa709a, #fee140)',
        ];

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

                document.body.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3500);
            }, i * 30);
        }
    }

    private createFireworks(): void {
        const colors = ['#667eea', '#f5576c', '#4facfe', '#43e97b', '#fa709a'];

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight * 0.5;

                for (let j = 0; j < 30; j++) {
                    const firework = document.createElement('div');
                    firework.className = 'firework';
                    firework.style.left = x + 'px';
                    firework.style.top = y + 'px';
                    firework.style.background = colors[Math.floor(Math.random() * colors.length)];

                    const angle = (Math.PI * 2 * j) / 30;
                    const velocity = 100 + Math.random() * 100;
                    const tx = Math.cos(angle) * velocity;
                    const ty = Math.sin(angle) * velocity;

                    firework.style.setProperty('--tx', tx + 'px');
                    firework.style.setProperty('--ty', ty + 'px');
                    firework.style.animation = 'fireworkExplosion 1s ease-out forwards';

                    document.body.appendChild(firework);

                    setTimeout(() => firework.remove(), 1000);
                }
            }, i * 400);
        }
    }

    private showVictoryBanner(): void {
        const banner = document.createElement('div');
        banner.className = 'victory-banner';
        banner.innerHTML = `
            <h2>🏆 Victory! 🏆</h2>
            <p>Player ${this.state.winner} is the champion!</p>
        `;

        document.body.appendChild(banner);

        // Remove banner after 3 seconds
        setTimeout(() => {
            banner.style.animation = 'bannerAppear 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55) reverse forwards';
            setTimeout(() => banner.remove(), 300);
        }, 3000);
    }

    private updateStatus(): void {
        if (this.statusElement) {
            this.statusElement.textContent = `Player ${this.state.currentPlayer}'s Turn`;
            this.statusElement.classList.remove('winner');
        }
    }

    private updateScoreDisplay(): void {
        if (this.scoreXElement) {
            this.scoreXElement.textContent = this.state.scores.X.toString();
        }
        if (this.scoreOElement) {
            this.scoreOElement.textContent = this.state.scores.O.toString();
        }
        if (this.scoreDrawElement) {
            this.scoreDrawElement.textContent = this.state.scores.draws.toString();
        }
    }

    private resetGame(): void {
        // Reset board state
        this.state.board = Array(9).fill(null);
        this.state.currentPlayer = 'X';
        this.state.isGameOver = false;
        this.state.winner = null;
        this.state.winningLine = null;

        // Reset UI
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('taken', 'player-x', 'player-o', 'winning-cell');
        });

        this.updateStatus();
    }

    public getGameState(): GameState {
        return { ...this.state, board: [...this.state.board] };
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new HelloWorldApp();
    const game = new TicTacToeGame();

    // Make app and game available globally for debugging (optional)
    (window as any).app = app;
    (window as any).game = game;

    console.log('%c🎮 Tic Tac Toe Game Ready! 🎮', 'font-size: 18px; font-weight: bold; color: #4facfe;');
});
