import * as THREE from 'three';

export class Player {
    constructor(scene, road) {
        this.scene = scene;
        this.road = road;
        this.currentLane = 1; // Start in lane 1 (0-indexed)
        this.targetX = this.road.getLaneX(this.currentLane);
        this.speed = 0.3; // Lane switching speed

        this.createCar();
    }

    createCar() {
        this.carGroup = new THREE.Group();

        // Car body (main)
        const bodyGeometry = new THREE.BoxGeometry(1.2, 0.5, 2);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: 0xff0000,
            metalness: 0.6,
            roughness: 0.4
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.5;
        body.castShadow = true;
        this.carGroup.add(body);

        // Car cabin
        const cabinGeometry = new THREE.BoxGeometry(1, 0.4, 1);
        const cabinMaterial = new THREE.MeshStandardMaterial({
            color: 0xcc0000,
            metalness: 0.5,
            roughness: 0.5
        });
        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.position.y = 0.9;
        cabin.position.z = -0.2;
        cabin.castShadow = true;
        this.carGroup.add(cabin);

        // Windshield
        const windshieldGeometry = new THREE.BoxGeometry(0.9, 0.35, 0.1);
        const windshieldMaterial = new THREE.MeshStandardMaterial({
            color: 0x88ccff,
            metalness: 0.9,
            roughness: 0.1,
            transparent: true,
            opacity: 0.6
        });
        const windshield = new THREE.Mesh(windshieldGeometry, windshieldMaterial);
        windshield.position.y = 0.88;
        windshield.position.z = 0.25;
        this.carGroup.add(windshield);

        // Head lights
        const lightGeometry = new THREE.BoxGeometry(0.3, 0.15, 0.1);
        const lightMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });

        const leftLight = new THREE.Mesh(lightGeometry, lightMaterial);
        leftLight.position.set(-0.4, 0.35, 1.05);
        this.carGroup.add(leftLight);

        const rightLight = new THREE.Mesh(lightGeometry, lightMaterial);
        rightLight.position.set(0.4, 0.35, 1.05);
        this.carGroup.add(rightLight);

        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.25, 0.25, 0.2, 16);
        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x111111,
            metalness: 0.3,
            roughness: 0.7
        });

        const wheelPositions = [
            { x: -0.6, z: 0.8 },  // Front left
            { x: 0.6, z: 0.8 },   // Front right
            { x: -0.6, z: -0.8 }, // Back left
            { x: 0.6, z: -0.8 }   // Back right
        ];

        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, 0.25, pos.z);
            wheel.castShadow = true;
            this.carGroup.add(wheel);
        });

        this.carGroup.position.set(this.targetX, 0, 8);
        this.scene.add(this.carGroup);
    }

    moveLeft() {
        if (this.currentLane > 0) {
            this.currentLane--;
            this.targetX = this.road.getLaneX(this.currentLane);
        }
    }

    moveRight() {
        if (this.currentLane < this.road.numLanes - 1) {
            this.currentLane++;
            this.targetX = this.road.getLaneX(this.currentLane);
        }
    }

    update() {
        // Smooth lane transition
        const dx = this.targetX - this.carGroup.position.x;
        this.carGroup.position.x += dx * this.speed;
    }

    getPosition() {
        return this.carGroup.position;
    }

    getBoundingBox() {
        return new THREE.Box3().setFromObject(this.carGroup);
    }
}
