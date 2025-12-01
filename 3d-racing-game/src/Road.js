import * as THREE from 'three';

export class Road {
    constructor(scene) {
        this.scene = scene;
        this.roadWidth = 12;
        this.numLanes = 4;
        this.laneWidth = this.roadWidth / this.numLanes;
        this.scrollSpeed = 0;

        this.createRoad();
        this.createLaneMarkers();
        this.createBackground();
    }

    createRoad() {
        // Main road surface
        const roadGeometry = new THREE.PlaneGeometry(this.roadWidth, 100);
        const roadMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
            roughness: 0.9,
            metalness: 0.1
        });
        this.roadMesh = new THREE.Mesh(roadGeometry, roadMaterial);
        this.roadMesh.rotation.x = -Math.PI / 2;
        this.roadMesh.receiveShadow = true;
        this.scene.add(this.roadMesh);

        // Road borders (white lines)
        const borderMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const borderGeometry = new THREE.PlaneGeometry(0.3, 100);

        const leftBorder = new THREE.Mesh(borderGeometry, borderMaterial);
        leftBorder.rotation.x = -Math.PI / 2;
        leftBorder.position.set(-this.roadWidth / 2, 0.02, 0);
        this.scene.add(leftBorder);

        const rightBorder = new THREE.Mesh(borderGeometry, borderMaterial);
        rightBorder.rotation.x = -Math.PI / 2;
        rightBorder.position.set(this.roadWidth / 2, 0.02, 0);
        this.scene.add(rightBorder);
    }

    createLaneMarkers() {
        this.laneMarkers = [];
        const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const markerGeometry = new THREE.PlaneGeometry(0.15, 2);

        // Create lane dividers
        for (let lane = 1; lane < this.numLanes; lane++) {
            const x = -this.roadWidth / 2 + lane * this.laneWidth;

            // Create multiple markers along the road
            for (let z = -50; z < 50; z += 6) {
                const marker = new THREE.Mesh(markerGeometry, markerMaterial);
                marker.rotation.x = -Math.PI / 2;
                marker.position.set(x, 0.02, z);
                this.laneMarkers.push(marker);
                this.scene.add(marker);
            }
        }
    }

    createBackground() {
        // Grass on sides
        const grassMaterial = new THREE.MeshStandardMaterial({
            color: 0x2d5016,
            roughness: 0.95
        });
        const grassGeometry = new THREE.PlaneGeometry(30, 100);

        const leftGrass = new THREE.Mesh(grassGeometry, grassMaterial);
        leftGrass.rotation.x = -Math.PI / 2;
        leftGrass.position.set(-this.roadWidth / 2 - 15, -0.1, 0);
        leftGrass.receiveShadow = true;
        this.scene.add(leftGrass);

        const rightGrass = new THREE.Mesh(grassGeometry, grassMaterial);
        rightGrass.rotation.x = -Math.PI / 2;
        rightGrass.position.set(this.roadWidth / 2 + 15, -0.1, 0);
        rightGrass.receiveShadow = true;
        this.scene.add(rightGrass);
    }

    update(speed) {
        this.scrollSpeed = speed;

        // Scroll lane markers
        this.laneMarkers.forEach(marker => {
            marker.position.z += this.scrollSpeed;

            // Reset marker when it goes too far
            if (marker.position.z > 50) {
                marker.position.z = -50;
            }
        });
    }

    getLaneX(laneIndex) {
        // Returns the X position for a given lane (0 to numLanes-1)
        return -this.roadWidth / 2 + laneIndex * this.laneWidth + this.laneWidth / 2;
    }
}
