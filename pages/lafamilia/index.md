<style>
/* Electric edge canvas */
#electric-edge {
	position: fixed !important;
opacity: 60%;
	inset: 0 !important;

	width: 100vw !important;
	height: 100vh !important;

	max-width: none !important;
	margin: 0 !important;
	padding: 0 !important;

	background: transparent !important;
	border: none !important;
	border-radius: 0 !important;
	box-shadow: none !important;

	backdrop-filter: none !important;
	-webkit-backdrop-filter: none !important;

	pointer-events: none !important;

	z-index: 9999 !important;
}
</style>

<canvas id="electric-edge"></canvas>

```{=html}
<a class="home-sigil" href="/" aria-label="Home">∴ ⊢ ⟡ HOME / INDEX ⟡ ⊣ ∴</a>
```

```{=html}
<div>
<strong>Docs</strong>
```

<!--links start-->

[Starling murmuration simulation](docs/murmuration/murmuration.html)  
[Second is next paradox](docs/XXX.html)  

<!--links end-->

**Media** 

[Audio, video and images](media/index.html)

```{=html}
</div>
```


<style>
header { margin-top:80px; }
</style>

<style>
/* ===== HOME SIGIL (GLITCH CONTROL NODE) ===== */

.home-sigil {
  position: fixed;
  top: 18px;
  right: 18px;

  z-index: 50;

  font-family: 'Blackout', system-ui, sans-serif;
  font-size: 16px;

  letter-spacing: 0.22em;
  text-decoration: none;

  color: rgba(220, 240, 255, 0.75);

  padding: 10px 14px;

  border-radius: 999px;

  border: 1px solid rgba(255,255,255,0.08);

  background: rgba(5, 5, 15, 0.35);
  backdrop-filter: blur(12px);

  box-shadow:
    0 0 30px rgba(120, 90, 255, 0.18),
    0 0 60px rgba(0, 200, 255, 0.08),
    inset 0 0 12px rgba(255,255,255,0.03);

  animation:
    homeFlicker 3.5s infinite,
    homeDrift 6s ease-in-out infinite;

  overflow: hidden;
}

/* ===== MAIN GLITCH TEXT LAYER ===== */
.home-sigil::before,
.home-sigil::after {
  content: attr(aria-label);
  position: absolute;
  top: 0;
  left: 0;

  width: 100%;
  height: 100%;

  padding: 10px 14px;
  border-radius: 999px;

  opacity: 0;
  pointer-events: none;
}

/* cyan ghost shift */
.home-sigil::before {
  color: rgba(0, 255, 255, 0.35);
  transform: translate(2px, 0);
}

/* magenta ghost shift */
.home-sigil::after {
  color: rgba(255, 0, 200, 0.25);
  transform: translate(-2px, 0);
}

/* ===== HOVER = FULL GLITCH ACTIVATION ===== */
.home-sigil:hover {
  color: rgba(255,255,255,0.95);
  transform: scale(1.08);

  box-shadow:
    0 0 60px rgba(160, 100, 255, 0.35),
    0 0 120px rgba(0, 220, 255, 0.18),
    inset 0 0 18px rgba(255,255,255,0.05);

  animation: homeFlicker 0.6s infinite;
}

.home-sigil:hover::before {
  opacity: 1;
  animation: glitchShiftA 0.25s infinite linear;
}

.home-sigil:hover::after {
  opacity: 1;
  animation: glitchShiftB 0.18s infinite linear;
}

/* ===== ANIMATIONS ===== */

/* unstable signal flicker */
@keyframes homeFlicker {
  0%   { opacity: 0.9; filter: brightness(1); }
  7%   { opacity: 0.4; }
  10%  { opacity: 1; }
  12%  { opacity: 0.2; }
  15%  { opacity: 0.95; }
  100% { opacity: 0.85; }
}

/* subtle drift like floating UI layer */
@keyframes homeDrift {
  0%, 100% { transform: translateY(0px); }
  50%      { transform: translateY(-2px); }
}

/* glitch channel A (cyan) */
@keyframes glitchShiftA {
  0%   { transform: translate(2px, 0); clip-path: inset(0 0 80% 0); }
  25%  { transform: translate(-3px, 1px); clip-path: inset(10% 0 40% 0); }
  50%  { transform: translate(4px, -1px); clip-path: inset(40% 0 20% 0); }
  75%  { transform: translate(-2px, 0); clip-path: inset(20% 0 60% 0); }
  100% { transform: translate(2px, 0); clip-path: inset(0 0 80% 0); }
}

/* glitch channel B (magenta) */
@keyframes glitchShiftB {
  0%   { transform: translate(-2px, 0); clip-path: inset(60% 0 0 0); }
  25%  { transform: translate(3px, -1px); clip-path: inset(30% 0 30% 0); }
  50%  { transform: translate(-4px, 1px); clip-path: inset(10% 0 50% 0); }
  75%  { transform: translate(2px, 0); clip-path: inset(50% 0 10% 0); }
  100% { transform: translate(-2px, 0); clip-path: inset(60% 0 0 0); }
}
</style>
<!-- Electric edge effect -->
		
<script>
(() => {
	const canvas = document.getElementById("electric-edge");

	if (!canvas) {
		console.error("electric-edge canvas not found");
		return;
	}

	const ctx = canvas.getContext("2d");

	if (!ctx) {
		console.error("Could not get canvas context");
		return;
	}

	let width;
	let height;
	let dpr;

	const arcs = [];

	function resize() {
		dpr = window.devicePixelRatio || 1;

		width = window.innerWidth;
		height = window.innerHeight;

		canvas.width = width * dpr;
		canvas.height = height * dpr;

		canvas.style.width = width + "px";
		canvas.style.height = height + "px";

		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	}

	window.addEventListener("resize", resize);
	resize();


	/*
	 * Create a short electrical arc.
	 */
	function createArc() {

		const edge = Math.floor(Math.random() * 4);

		const length = 80 + Math.random() * 250;
		const segments = 8;

		const points = [];

		let x;
		let y;

		if (edge === 0) {
			// TOP
			x = Math.random() * width;
			y = 0;

			for (let i = 0; i <= segments; i++) {
				points.push({
					x: x + i * length / segments,
					y: y + (Math.random() - 0.5) * 12
				});
			}

		} else if (edge === 1) {
			// RIGHT
			x = width;
			y = Math.random() * height;

			for (let i = 0; i <= segments; i++) {
				points.push({
					x: x + (Math.random() - 0.5) * 12,
					y: y + i * length / segments
				});
			}

		} else if (edge === 2) {
			// BOTTOM
			x = Math.random() * width;
			y = height;

			for (let i = 0; i <= segments; i++) {
				points.push({
					x: x + i * length / segments,
					y: y + (Math.random() - 0.5) * 12
				});
			}

		} else {
			// LEFT
			x = 0;
			y = Math.random() * height;

			for (let i = 0; i <= segments; i++) {
				points.push({
					x: x + (Math.random() - 0.5) * 12,
					y: y + i * length / segments
				});
			}
		}

		arcs.push({
			points,
			age: 0,
			life: 120 + Math.random() * 300
		});
	}


	function drawArc(arc) {

		const p = arc.age / arc.life;

		/*
		 * Strong visible fade.
		 */
		let alpha;

		if (p < 0.1) {
			alpha = p / 0.1;
		} else {
			alpha = 1 - ((p - 0.1) / 0.9);
		}

		/*
		 * Aggressive random electrical flickering.
		 */
		alpha *= Math.random() < 0.25
			? 0.2
			: 0.8 + Math.random() * 0.2;


		/*
		 * LARGE BLUE AURA
		 */
		ctx.save();

		ctx.beginPath();

		ctx.moveTo(
			arc.points[0].x,
			arc.points[0].y
		);

		for (let i = 1; i < arc.points.length; i++) {
			ctx.lineTo(
				arc.points[i].x,
				arc.points[i].y
			);
		}

		ctx.strokeStyle =
			`rgba(0, 80, 255, ${alpha})`;

		ctx.lineWidth = 14;

		ctx.shadowColor =
			`rgba(0, 80, 255, ${alpha})`;

		ctx.shadowBlur = 35;

		ctx.stroke();

		ctx.restore();


		/*
		 * BRIGHT BLUE CORE
		 */
		ctx.save();

		ctx.beginPath();

		ctx.moveTo(
			arc.points[0].x,
			arc.points[0].y
		);

		for (let i = 1; i < arc.points.length; i++) {
			ctx.lineTo(
				arc.points[i].x,
				arc.points[i].y
			);
		}

		ctx.strokeStyle =
			`rgba(80, 200, 255, ${alpha})`;

		ctx.lineWidth = 3;

		ctx.shadowColor =
			`rgba(0, 150, 255, ${alpha})`;

		ctx.shadowBlur = 12;

		ctx.stroke();

		ctx.restore();


		/*
		 * WHITE/BLUE HOT CENTRE
		 */
		ctx.save();

		ctx.beginPath();

		ctx.moveTo(
			arc.points[0].x,
			arc.points[0].y
		);

		for (let i = 1; i < arc.points.length; i++) {
			ctx.lineTo(
				arc.points[i].x,
				arc.points[i].y
			);
		}

		ctx.strokeStyle =
			`rgba(180, 235, 255, ${alpha * 0.9})`;

		ctx.lineWidth = 1;

		ctx.stroke();

		ctx.restore();
	}


	let lastTime = performance.now();
	let spawnTimer = 0;


	function animate(now) {

		const delta = now - lastTime;

		lastTime = now;

		ctx.clearRect(
			0,
			0,
			width,
			height
		);


		/*
		 * Spawn frequently enough that the effect
		 * should be unmistakable.
		 */
		spawnTimer += delta;

		if (spawnTimer > 70) {

			createArc();

			/*
			 * Frequently make several arcs simultaneously.
			 */
			if (Math.random() < 0.35) {
				createArc();
			}

			spawnTimer = 0;
		}


		/*
		 * Draw existing arcs.
		 */
		for (let i = arcs.length - 1; i >= 0; i--) {

			const arc = arcs[i];

			arc.age += delta;

			if (arc.age >= arc.life) {
				arcs.splice(i, 1);
				continue;
			}

			drawArc(arc);
		}


		requestAnimationFrame(animate);
	}


	requestAnimationFrame(animate);

})();
</script>


