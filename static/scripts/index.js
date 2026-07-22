const petalImg = new Image();
petalImg.src = "/static/petal.svg";

const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

const petals = [];
const COUNT = 80;

class Petal {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x = initial
            ? Math.random() * canvas.width
            : -40;

        this.y = initial
            ? Math.random() * canvas.height
            : Math.random() * canvas.height;

        this.size = 10 + Math.random() * 20;

        this.speedX = 50 + Math.random() * 200;
        this.speedY = -0.2 + Math.random() * 0.8;

        this.rotation = (Math.random() * Math.PI * 2) ;
        this.rotationSpeed = (-0.5 + Math.random()) * 2;

        this.wave = (Math.random() * Math.PI * 2) / 0.15;
        this.waveSpeed = (0.01 + Math.random() * 0.02) / 0.15;
        this.waveAmount = (15 + Math.random() * 25) / 0.15;

		this.flip = Math.random();
        this.flipSpeed = 0.3;
        
		this.color = "#7f0b21";
    }

    update(dt) {
        this.wave += this.waveSpeed * dt;

        this.x += this.speedX * dt;
        this.y += this.speedY + Math.sin(this.wave) * 0.15 * dt;

        this.rotation += this.rotationSpeed * dt;
		this.flip += this.flipSpeed * dt;
		this.wave += this.waveSpeed * dt;

        if (
            this.x > canvas.width + 40 ||
            this.y > canvas.height + 40 ||
            this.y < -40
        ) {
            this.reset();
        }
    }

    draw() {
		const s = this.size;

		const depth = Math.cos(this.flip);

		const scaleX = (0.25 + Math.abs(depth) * 0.75);   // flip illusion
		const scaleY = (0.85 + Math.abs(depth) * 0.15);   // slight squash
		const skew = Math.sin(this.flip) * 0.4; // tilt/bend feel

		const alpha = 0.4 + Math.abs(depth) * 0.6;


		ctx.save();

		ctx.globalAlpha = alpha;

		ctx.translate(
			this.x,
			this.y + Math.sin(this.wave) * this.waveAmount
		);

		ctx.rotate(this.rotation);

		ctx.transform(
			scaleX, skew, 0,
			scaleY, 0, 0
		);

		ctx.drawImage(
			petalImg,
			-s / 2,
			-s / 2,
			s,
			s
		);

		ctx.restore();
    }
}

for (let i = 0; i < COUNT; i++) {
    petals.push(new Petal());
}

let lastTime = performance.now();

function animate(now) {
	let dt = (now - lastTime) / 1000;
    lastTime = now;
     // Prevent huge jumps after tab switches
    dt = Math.min(dt, 1 / 30); // Max ~33 ms
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const petal of petals) {
		petal.update(dt);
        petal.draw();
    }
    requestAnimationFrame(animate);
}
animate(lastTime);

