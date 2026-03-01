var canvas = document.getElementById('triangleCanvas');
var ctx = canvas.getContext('2d');


class TriangleDrawer {
	constructor() {
		this.vertexes = [];		
	}

	draw() {
	}

	onClick(x, y) {
		this.vertexes.push({x, y});
		if (this.vertexes.length > 3) {
			this.vertexes.shift();
		}

		if (this.vertexes.length === 3) {
			this.draw();
		}
	}

	draw() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = '#' + Math.floor(Math.random()*0xFFFFFF).toString(16);

		ctx.beginPath();
		ctx.moveTo(this.vertexes[0].x, this.vertexes[0].y);
		ctx.lineTo(this.vertexes[1].x, this.vertexes[1].y);
		ctx.lineTo(this.vertexes[2].x, this.vertexes[2].y);
		ctx.lineTo(this.vertexes[0].x, this.vertexes[0].y);
		ctx.closePath();

		ctx.fill()
	}
};

var drawer = new TriangleDrawer();

canvas.addEventListener('click', function(event) {
	var rect = canvas.getBoundingClientRect();
	var x = event.clientX - rect.left;
	var y = event.clientY - rect.top;
	drawer.onClick(x, y);
});