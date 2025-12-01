import * as THREE from 'three';

export class Enemy {
    constructor(scene, road, speedFactor) {
        this.scene = scene;
        this.road = road;
        this.speedFactor = speedFactor;
        this.speed = 0.15 + speedFactor * 0.02;
        this.active = true;

        // Random lane
        this.lane = Math.floor(Math.random() * road.numLanes);

        this.createCar();
    }

    createCar() {
        this.carGroup = new THREE.Group();

        // Random color
        const colors = [0x0066ff, 0x00ff66, 0xff6600, 0x9900ff, 0xffff00];
        const carColor = colors[Math.floor(Math.random() * colors.length)];

        // Car body (main)
        const bodyGeometry = new THREE.BoxGeometry(1.2, 0.5, 2);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: carColor,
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
            color: new THREE.Color(carColor).multiplyScalar(0.8),
            metalness: 0.5,
            roughness: 0.5
        });
        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.position.y = 0.9;
        cabin.position.z = 0.2;
        cabin.castShadow = true;
        this.carGroup.add(cabin);

        // Rear window
        const windowGeometry = new THREE.BoxGeometry(0.9, 0.35, 0.1);
        const windowMaterial = new THREE.MeshStandardMaterial({
            color: 0x88ccff,
            metalness: 0.9,
            roughness: 0.1,
            transparent: true,
            opacity: 0.6
        });
        const window = new THREE.Mesh(windowGeometry, windowMaterial);
        window.position.y = 0.88;
        window.position.z = -0.25;
        this.carGroup.add(window);

        // Rear lights
        const lightGeometry = new THREE.BoxGeometry(0.25, 0.15, 0.1);
        const lightMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

        const leftLight = new THREE.Mesh(lightGeometry, lightMaterial);
        leftLight.position.set(-0.4, 0.35, -1.05);
        this.carGroup.add(leftLight);

        const rightLight = new THREE.Mesh(lightGeometry, lightMaterial);
        rightLight.position.set(0.4, 0.35, -1.05);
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

        // Position at random lane, far back
        const x = this.road.getLaneX(this.lane);
        const z = -30 - Math.random() * 20;
        this.carGroup.position.set(x, 0, z);

        this.scene.add(this.carGroup);
    }

    update() {
        if (!this.active) return;

        // Move towards camera
        this.carGroup.position.z += this.speed;

        // Remove if too far ahead
        if (this.carGroup.position.z > 15) {
            this.active = false;
            this.destroy();
        }
    }

    getBoundingBox() {
        return new THREE.Box3().setFromObject(this.carGroup);
    }

    destroy() {
        this.scene.remove(this.carGroup);
        this.carGroup.traverse((child) => {
            if (child.geometry) child.geometry.dispose();
            if (child.material) child.material.dispose();
        });
    }

    isActive() {
        return this.active;
    }
}
