import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

class Experience {
    canvas: HTMLCanvasElement;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    clock: THREE.Clock;
    
    // Objects
    meshes: THREE.Mesh[] = [];
    points: THREE.Points | null = null;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.scene = new THREE.Scene();
        this.clock = new THREE.Clock();

        // Sizes
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;

        // Camera
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 2, 8);
        this.scene.add(this.camera);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Lights
        this.addLights();
        
        // Content
        this.addContent();
        
        // Animation
        this.setupAnimations();

        // Start Loop
        this.animate();

        // Listeners
        window.addEventListener("resize", this.onResize.bind(this));
    }

    private addLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xffffff, 1);
        sunLight.position.set(5, 5, 5);
        this.scene.add(sunLight);
    }

    private addContent() {
        // 1. Create Floating "Seeds" (Abstract Dodecahedrons)
        const geometry = new THREE.DodecahedronGeometry(1, 0);
        const material = new THREE.MeshStandardMaterial({ 
            color: 0x16a34a, 
            flatShading: true,
            metalness: 0.3,
            roughness: 0.4,
            emissive: 0x052e16,
            emissiveIntensity: 0.2
        });

        for (let i = 0; i < 20; i++) {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15
            );
            mesh.rotation.x = Math.random() * Math.PI;
            mesh.rotation.y = Math.random() * Math.PI;
            const scale = Math.random() * 0.6 + 0.1;
            mesh.scale.set(scale, scale, scale);
            
            this.scene.add(mesh);
            this.meshes.push(mesh);
        }

        // 2. Create "Grain" Particles
        const particlesCount = 1000;
        const positions = new Float32Array(particlesCount * 3);
        for(let i = 0; i < particlesCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 30;
        }
        
        const particlesGeometry = new THREE.BufferGeometry();
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.05,
            color: 0xfacc15, // Golden/Earth yellow
            transparent: true,
            opacity: 0.6,
            sizeAttenuation: true
        });
        
        this.points = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene.add(this.points);

        // 3. Add a "Digital Field" Plane
        const groundGeo = new THREE.PlaneGeometry(60, 60, 40, 40);
        const groundMat = new THREE.MeshStandardMaterial({ 
            color: 0x15803d, 
            wireframe: true,
            transparent: true,
            opacity: 0.1
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI * 0.5;
        ground.position.y = -6;
        this.scene.add(ground);
    }


    private setupAnimations() {
        // Floating animation for meshes
        this.meshes.forEach((mesh, i) => {
            gsap.to(mesh.position, {
                y: `+=${Math.random() * 2}`,
                duration: 2 + Math.random() * 2,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
                delay: i * 0.1
            });
            
            gsap.to(mesh.rotation, {
                x: "+=2",
                y: "+=2",
                duration: 5 + Math.random() * 5,
                repeat: -1,
                ease: "none"
            });
        });

        // Scroll animations
        ScrollTrigger.create({
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
            onUpdate: (self) => {
                const progress = self.progress;
                
                // Camera fly-through path
                this.camera.position.x = Math.sin(progress * Math.PI * 0.5) * 10;
                this.camera.position.z = 8 - progress * 20;
                this.camera.position.y = 2 + Math.cos(progress * Math.PI * 0.2) * 4;
                
                // Smooth lookAt target transition
                const targetY = -progress * 5;
                this.camera.lookAt(0, targetY, 0);

                // Rotate group slightly based on scroll
                if (this.points) {
                    this.points.rotation.y = progress * Math.PI;
                    this.points.rotation.z = progress * 0.5;
                }
            }
        });

    }

    private onResize() {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    private animate() {
        this.renderer.render(this.scene, this.camera);
        requestAnimationFrame(this.animate.bind(this));
    }

    public destroy() {
        window.removeEventListener("resize", this.onResize.bind(this));
        
        // Dispose geometries and materials
        this.meshes.forEach(mesh => {
            mesh.geometry.dispose();
            (mesh.material as THREE.Material).dispose();
        });
        
        this.renderer.dispose();
        
        // Kill ScrollTriggers
        ScrollTrigger.getAll().forEach(st => st.kill());
    }
}

export default Experience;
