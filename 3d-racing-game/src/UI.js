export class UI {
    constructor() {
        // Get all UI elements
        this.menuScreen = document.getElementById('menu');
        this.hudScreen = document.getElementById('hud');
        this.pauseScreen = document.getElementById('pause');
        this.gameoverScreen = document.getElementById('gameover');

        this.scoreElement = document.getElementById('score');
        this.speedLevelElement = document.getElementById('speed-level');
        this.finalScoreElement = document.getElementById('final-score');

        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.quitBtn = document.getElementById('quit-btn');
    }

    showMenu() {
        this.hideAll();
        this.menuScreen.classList.remove('hidden');
    }

    showHUD() {
        this.hideAll();
        this.hudScreen.classList.remove('hidden');
    }

    showPause() {
        this.pauseScreen.classList.remove('hidden');
    }

    hidePause() {
        this.pauseScreen.classList.add('hidden');
    }

    showGameOver(finalScore) {
        this.finalScoreElement.textContent = finalScore;
        this.gameoverScreen.classList.remove('hidden');
    }

    hideAll() {
        this.menuScreen.classList.add('hidden');
        this.hudScreen.classList.add('hidden');
        this.pauseScreen.classList.add('hidden');
        this.gameoverScreen.classList.add('hidden');
    }

    updateScore(score) {
        this.scoreElement.textContent = score;
    }

    updateSpeedLevel(level) {
        this.speedLevelElement.textContent = level;
    }

    onStartClick(callback) {
        this.startBtn.addEventListener('click', callback);
    }

    onRestartClick(callback) {
        this.restartBtn.addEventListener('click', callback);
    }

    onQuitClick(callback) {
        this.quitBtn.addEventListener('click', callback);
    }
}
