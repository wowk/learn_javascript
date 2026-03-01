canvas = document.getElementById("chessboardCanvas");
ctx = canvas.getContext("2d");

class ChessBoardDrawer {
	constructor(x, y, width, height) {
		this.x = x;
		this.y = y;
		this.width = width;
		this.height = height;
		this.grid = [];
		this.has_chess = false;
		this.chess_count = 0
		this.colors = [ '#9900aa', '#228800' ]
		this.initGrid();
	}

	initGrid(rows, cols) {
		this.cell_w = Math.floor(this.width / cols);
		this.cell_h = Math.floor(this.height / rows);

		for (let row = 0 ; row < rows ; row++) {
			this.grid[row] = [];
			for (let col = 0 ; col < cols ; col++) {
				this.grid[row][col] = {
					x: this.x + col * this.cell_w + Math.floor(this.cell_w / 10 + 1),
					y: this.y + row * this.cell_h + Math.floor(this.cell_h / 10 + 1),
					w: this.cell_w - Math.floor(this.cell_w / 10 + 1),
					h: this.cell_h - Math.floor(this.cell_h / 10 + 1),
				};
			}
		}

		this.boundary_x = this.x;
		this.boundary_y = this.y;
		this.boundary_w = this.width + Math.floor(this.cell_w / 10 + 1);
		this.boundary_h = this.height + Math.floor(this.cell_h / 10 + 1);
	}

	drawBoundary() {
		ctx.strokeStyle = "#000";
		ctx.lineWidth = 2;
		ctx.strokeRect(this.boundary_x, this.boundary_y, this.boundary_w, this.boundary_h);
	}

	drawWhiteCell(x, y, w, h) {
		ctx.fillStyle = "#fff";
		ctx.strokeStyle = "#000";
		ctx.lineWidth = 1;
		ctx.strokeRect(x, y, w, h);
	}

	drawBlackCell(x, y, w, h) {
		ctx.fillStyle = "#000";
		ctx.fillRect(x, y, w, h);
	}

	drawChess(row, col, color) {
		// canvas 绘制圆形
		let arc_x = this.grid[row][col].x + Math.floor(this.grid[row][col].w / 2)
		let arc_y = this.grid[row][col].y + Math.floor(this.grid[row][col].h / 2)
		let arc_radius = this.grid[row][col].w / 2 - 2

		ctx.beginPath()
		ctx.arc(arc_x, arc_y, arc_radius, 0, 2 * Math.PI);
		ctx.fillStyle = color
		ctx.fill()
		ctx.closePath()
	}

	draw() {
		for (let row = 0 ; row < this.grid.length ; row++) {
			for (let col = 0 ; col < this.grid[row].length ; col++) {
				let cell = this.grid[row][col];
				if (((row + col) % 2 === 0)) { // 白格
					this.drawWhiteCell(cell.x, cell.y, cell.w, cell.h);
				} else {
					this.drawBlackCell(cell.x, cell.y, cell.w, cell.h);
				}
				ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
			}
		}

		this.drawBoundary();
	}

	putOnChess(x, y) {
		let col = Math.floor(x / this.cell_w)
		let row = Math.floor(y / this.cell_h)

		if (row < 0 || row >= this.grid.length) {
			return;
		}

		if (col < 0 || col >= this.grid[row].length) {
			return;
		}

		console.log(row + ' ' + col)

		if (this.grid[row][col].has_chess == true) {
			return;
		}

		this.drawChess(row, col, this.colors[this.chess_count % 2]);
		this.grid[row][col].has_chess = true
		this.chess_count += 1;
	}
};

var chessboard = new ChessBoardDrawer(0, 0, 400, 400);
chessboard.initGrid(20, 20);
chessboard.draw();


document.addEventListener('click', function(event) {
	var rect = canvas.getBoundingClientRect();
	var x = event.clientX - rect.left;
	var y = event.clientY - rect.top;
	chessboard.putOnChess(x, y)
});