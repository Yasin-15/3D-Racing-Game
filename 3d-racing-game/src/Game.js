import * as THREE from 'three';
import { Road } from './Road.js';
import { Player } from './Player.js';
import { Enemy } from './Enemy.js';
import { UI } from './UI.js';

export class Game {
    constructor() {
        this.state = 'MENU'; // MENU, PLAYING, PAUSED, GAMEOVER
        this.score = 0;
        this.speedFactor = 0;
        this.spawnTimer = 0;
        this.enemies = [];

        this.ui = new UI();
        this.setupUI();
        this.init();
        this.setupEventListeners();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000510);
        this.scene.fog = new THREE.Fog(0x000510, 20, 50);

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 5, 12);
        this.camera.lookAt(0, 0, 0);

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        const container = document.getElementById('canvas-container');
        container.appendChild(this.renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7);
        directionalLight.castShadow = true;
        directionalLight.shadow.camera.left = -20;
        directionalLight.shadow.camera.right = 20;
        directionalLight.shadow.camera.top = 20;
        directionalLight.shadow.camera.bottom = -20;
        this.scene.add(directionalLight);

        // Create game objects
        this.road = new Road(this.scene);
        this.player = new Player(this.scene, this.road);

        // Start animation loop
        this.animate();
    }

    setupUI() {
        this.ui.showMenu();

        this.ui.onStartClick(() => {
            this.startGame();
        });

        this.ui.onRestartClick(() => {
            this.restartGame();
        });

        this.ui.onQuitClick(() => {
            this.quitGame();
        });
    }

    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (this.state === 'PLAYING') {
                if (e.key === 'ArrowLeft') {
                    this.player.moveLeft();
                } else if (e.key === 'ArrowRight') {
                    this.player.moveRight();
                } else if (e.key === 'p' || e.key === 'P') {
                    this.pause();
                }
            } else if (this.state === 'PAUSED') {
                if (e.key === 'p' || e.key === 'P') {
                    this.resume();
                }
            }

            if (e.key === 'Escape') {
                if (this.state === 'PLAYING' || this.state === 'PAUSED') {
                    this.quitGame();
                }
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    startGame() {
        this.state = 'PLAYING';
        this.score = 0;
        this.speedFactor = 0;
        this.spawnTimer = 0;

        // Clear existing enemies
        this.enemies.forEach(enemy => enemy.destroy());
        this.enemies = [];

        this.ui.showHUD();
        this.ui.updateScore(0);
        this.ui.updateSpeedLevel(0);
    }

    pause() {
        this.state = 'PAUSED';
        this.ui.showPause();
    }

    resume() {
        this.state = 'PLAYING';
        this.ui.hidePause();
    }

    restartGame() {
        this.startGame();
    }

    quitGame() {
        this.state = 'MENU';

        // Clear enemies
        this.enemies.forEach(enemy => enemy.destroy());
        this.enemies = [];

        this.ui.showMenu();
    }

    gameOver() {
        this.state = 'GAMEOVER';
        this.ui.showGameOver(this.score);
    }

    update() {
        if (this.state !== 'PLAYING') return;

        // Update score
        this.score++;
        if (this.score % 100 === 0) {
            this.ui.updateScore(this.score);
        }

        // Increase difficulty
        if (this.score % 500 === 0) {
            this.speedFactor++;
            this.ui.updateSpeedLevel(this.speedFactor);
        }

        // Update road
        const roadSpeed = 0.3 + this.speedFactor * 0.05;
        this.road.update(roadSpeed);

        // Update player
        this.player.update();

        // Spawn enemies
        this.spawnTimer++;
        const spawnInterval = Math.max(30, 80 - this.speedFactor * 5);
        if (this.spawnTimer > spawnInterval) {
            if (Math.random() < 0.6) {
                const enemy = new Enemy(this.scene, this.road, this.speedFactor);
                this.enemies.push(enemy);
            }
            this.spawnTimer = 0;
        }

        // Update enemies
        this.enemies = this.enemies.filter(enemy => {
            if (enemy.isActive()) {
                enemy.update();
                return true;
            }
            return false;
        });

        // Collision detection
        const playerBox = this.player.getBoundingBox();
        for (let enemy of this.enemies) {
            const enemyBox = enemy.getBoundingBox();
            if (playerBox.intersectsBox(enemyBox)) {
                this.gameOver();
                break;
            }
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        this.update();
        this.renderer.render(this.scene, this.camera);
    }
}
