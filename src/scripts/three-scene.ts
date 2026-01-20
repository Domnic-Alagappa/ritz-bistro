import * as THREE from 'three';

interface ParticleSystemOptions {
  container: HTMLElement;
  particleCount?: number;
  particleSize?: number;
  color?: number;
  speed?: number;
}

export class GoldParticleSystem {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private particles: THREE.Points;
  private particleGeometry: THREE.BufferGeometry;
  private mouseX = 0;
  private mouseY = 0;
  private targetMouseX = 0;
  private targetMouseY = 0;
  private container: HTMLElement;
  private animationId: number | null = null;
  private clock: THREE.Clock;

  constructor(options: ParticleSystemOptions) {
    const {
      container,
      particleCount = 500,
      particleSize = 2,
      color = 0xc9a962,
      speed = 0.5,
    } = options;

    this.container = container;
    this.clock = new THREE.Clock();

    // Scene setup
    this.scene = new THREE.Scene();

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 50;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(this.renderer.domElement);

    // Create particles
    this.particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Random positions in a sphere
      const radius = 40 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Random velocities
      velocities[i3] = (Math.random() - 0.5) * speed;
      velocities[i3 + 1] = (Math.random() - 0.5) * speed;
      velocities[i3 + 2] = (Math.random() - 0.5) * speed;

      // Random sizes
      sizes[i] = Math.random() * particleSize + 0.5;
    }

    this.particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.particleGeometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    this.particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Particle material with custom shader
    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uSize: { value: particleSize },
      },
      vertexShader: `
        attribute float size;
        uniform float uTime;
        uniform float uSize;
        varying float vAlpha;

        void main() {
          vAlpha = 0.3 + 0.7 * sin(uTime * 0.5 + position.x * 0.1);

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uSize * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;

          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.particles = new THREE.Points(this.particleGeometry, particleMaterial);
    this.scene.add(this.particles);

    // Add ambient lighting spheres
    this.addAmbientLights();

    // Event listeners
    this.setupEventListeners();

    // Start animation
    this.animate();
  }

  private addAmbientLights(): void {
    // Create glowing orbs at different positions
    const orbPositions = [
      { x: -30, y: 20, z: -20 },
      { x: 30, y: -15, z: -10 },
      { x: 0, y: 25, z: -30 },
    ];

    orbPositions.forEach((pos) => {
      const orbGeometry = new THREE.SphereGeometry(3, 16, 16);
      const orbMaterial = new THREE.MeshBasicMaterial({
        color: 0xc9a962,
        transparent: true,
        opacity: 0.1,
      });
      const orb = new THREE.Mesh(orbGeometry, orbMaterial);
      orb.position.set(pos.x, pos.y, pos.z);
      this.scene.add(orb);
    });
  }

  private setupEventListeners(): void {
    // Mouse move for parallax
    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 10;
      this.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 10;
    });

    // Resize handler
    window.addEventListener('resize', () => {
      this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    });
  }

  private animate = (): void => {
    this.animationId = requestAnimationFrame(this.animate);

    const elapsedTime = this.clock.getElapsedTime();

    // Update particle shader time
    const material = this.particles.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = elapsedTime;

    // Smooth mouse following
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    // Camera parallax
    this.camera.position.x = this.mouseX;
    this.camera.position.y = -this.mouseY;
    this.camera.lookAt(this.scene.position);

    // Slow rotation
    this.particles.rotation.y = elapsedTime * 0.05;
    this.particles.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;

    // Update particle positions for floating effect
    const positions = this.particleGeometry.attributes.position.array as Float32Array;
    const velocities = this.particleGeometry.attributes.velocity.array as Float32Array;

    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += velocities[i] * 0.1;
      positions[i + 1] += velocities[i + 1] * 0.1;
      positions[i + 2] += velocities[i + 2] * 0.1;

      // Boundary check - wrap around
      const maxDist = 60;
      if (Math.abs(positions[i]) > maxDist) velocities[i] *= -1;
      if (Math.abs(positions[i + 1]) > maxDist) velocities[i + 1] *= -1;
      if (Math.abs(positions[i + 2]) > maxDist) velocities[i + 2] *= -1;
    }

    this.particleGeometry.attributes.position.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  };

  public destroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    this.particleGeometry.dispose();
    (this.particles.material as THREE.Material).dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}

// Initialize function for use in Astro components
export function initThreeScene(containerId: string): GoldParticleSystem | null {
  const container = document.getElementById(containerId);
  if (!container) return null;

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  return new GoldParticleSystem({
    container,
    particleCount: 400,
    particleSize: 2.5,
    color: 0xc9a962,
    speed: 0.3,
  });
}
