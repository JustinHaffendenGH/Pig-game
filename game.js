// Pig City Game: Player movement and canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// World and player properties
const WORLD_WIDTH = 1600; // Two screens wide
const player = {
	x: 100,
	y: 300,
	width: 40,
	height: 60,
	color: '#ff69b4',
	speed: 4,
	dx: 0
};

// Camera offset
let cameraX = 0;

// NPC properties
const npcs = [
	{ x: 400, y: 300, width: 40, height: 60, color: '#4682b4', name: 'Deliah', message: 'Hi, I am Deliah!' },
	{ x: 600, y: 300, width: 40, height: 60, color: '#32cd32', name: 'Matthew', message: 'Hi, I am Matthew!' },
	{ x: 800, y: 300, width: 40, height: 60, color: '#ff69b4', name: 'Sadee', message: 'Hi, I am Sadee!' },
	{ x: 1000, y: 300, width: 40, height: 60, color: '#ff8c00', name: 'Justin', message: 'Hi, I am Justin!' },
	{ x: 1150, y: 300, width: 40, height: 60, color: '#9370db', name: 'Wayne', message: 'Hi, I am Wayne!' },
	{ x: 1300, y: 300, width: 40, height: 60, color: '#bdb76b', name: 'Lee', message: 'Hi, I am Lee!' },
	{ x: 1400, y: 300, width: 40, height: 60, color: '#db7093', name: 'Helen', message: 'Hi, I am Helen!' },
	{ x: 1500, y: 300, width: 40, height: 60, color: '#cd853f', name: 'Phil', message: 'Hi, I am Phil!' },
	{ x: 1550, y: 300, width: 40, height: 60, color: '#ffb6c1', name: 'Ellie', message: 'Hi, I am Ellie!' }
];

let interactionMessage = '';

// NPC movement directions
const npcDirections = [1, -1]; // 1 = right, -1 = left

// Update building and NPC positions for world
const buildings = [
	{ x: 50, y: 220, width: 80, height: 140, color: '#b0c4de', roof: '#778899', windows: '#fff' },
	{ x: 200, y: 180, width: 60, height: 180, color: '#ffe4b5', roof: '#cd853f', windows: '#add8e6' },
	{ x: 350, y: 250, width: 100, height: 110, color: '#fafad2', roof: '#bdb76b', windows: '#87ceeb' },
	{ x: 900, y: 220, width: 80, height: 140, color: '#e6e6fa', roof: '#9370db', windows: '#fff' },
	{ x: 1200, y: 230, width: 60, height: 130, color: '#ffe4e1', roof: '#db7093', windows: '#add8e6' }
];

function drawBackground() {
	// Sky
	ctx.fillStyle = '#87ceeb';
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	// Ground
	ctx.fillStyle = '#deb887';
	ctx.fillRect(0, 360, canvas.width, 40);
	// Buildings (background)
	buildings.forEach(b => {
		// Main building
		ctx.fillStyle = b.color;
		ctx.fillRect(b.x - cameraX, b.y, b.width, b.height);
		// Roof
		ctx.fillStyle = b.roof;
		ctx.fillRect(b.x - cameraX, b.y - 10, b.width, 10);
		// Windows
		for (let i = 0; i < 3; i++) {
			ctx.fillStyle = b.windows;
			ctx.fillRect(b.x - cameraX + 10 + i * 20, b.y + 20, 12, 18);
			ctx.fillRect(b.x - cameraX + 10 + i * 20, b.y + 60, 12, 18);
		}
	});
}

function checkInteraction() {
	interactionMessage = '';
	npcs.forEach(npc => {
		const close = Math.abs(player.x - npc.x) < player.width && Math.abs(player.y - npc.y) < player.height;
		if (close) {
			interactionMessage = npc.message;
		}
	});
}

function drawInteraction() {
	if (interactionMessage) {
		ctx.fillStyle = '#fff8dc';
		ctx.fillRect(10, 10, 300, 30);
		ctx.fillStyle = '#000';
		ctx.font = '16px Arial';
		ctx.fillText(interactionMessage, 20, 30);
	}
}

function handleKeyboardInput(e, isKeyDown) {
	const keyState = isKeyDown ? 'addEventListener' : 'removeEventListener';
	document[keyState]('keydown', (e) => {
		if (e.key === 'ArrowRight') player.dx = player.speed;
		if (e.key === 'ArrowLeft') player.dx = -player.speed;
	});
	document[keyState]('keyup', (e) => {
		if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') player.dx = 0;
	});
}

// Handle keyboard input
document.addEventListener('keydown', (e) => {
	if (e.key === 'ArrowRight') player.dx = player.speed;
	if (e.key === 'ArrowLeft') player.dx = -player.speed;
});
document.addEventListener('keyup', (e) => {
	if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') player.dx = 0;
});

function drawPlayer() {
	ctx.fillStyle = player.color;
	ctx.fillRect(player.x - cameraX, player.y, player.width, player.height);
}

function drawNPCs() {
	npcs.forEach(npc => {
		ctx.fillStyle = npc.color;
		ctx.fillRect(npc.x - cameraX, npc.y, npc.width, npc.height);
		ctx.fillStyle = '#000';
		ctx.font = '14px Arial';
		ctx.fillText(npc.name, npc.x - cameraX, npc.y - 5);
	});
}

function isColliding(rect1, rect2) {
	return (
		rect1.x < rect2.x + rect2.width &&
		rect1.x + rect1.width > rect2.x &&
		rect1.y < rect2.y + rect2.height &&
		rect1.y + rect1.height > rect2.y
	);
}

function updateNPCs() {
    npcs.forEach((npc, i) => {
        // Move NPC left/right
        npc.x += npcDirections[i % npcDirections.length] * 1.5; // NPC speed
        // Bounce off canvas edges
        if (npc.x < 0) {
            npc.x = 0;
            npcDirections[i % npcDirections.length] = 1;
        }
        if (npc.x + npc.width > WORLD_WIDTH) {
            npc.x = WORLD_WIDTH - npc.width;
            npcDirections[i % npcDirections.length] = -1;
        }
    });
}

function update() {
    let nextX = player.x + player.dx;
    // Prevent player from leaving canvas
    if (nextX < 0) nextX = 0;
    if (nextX + player.width > WORLD_WIDTH) nextX = WORLD_WIDTH - player.width;
    player.x = nextX;
    updateNPCs();
    checkInteraction();
    // Camera follows player, but stays within world bounds
    cameraX = Math.max(0, Math.min(player.x + player.width / 2 - canvas.width / 2, WORLD_WIDTH - canvas.width));
}

function gameLoop() {
	drawBackground();
	update();
	drawPlayer();
	drawNPCs();
	drawInteraction();
	requestAnimationFrame(gameLoop);
}

gameLoop();

