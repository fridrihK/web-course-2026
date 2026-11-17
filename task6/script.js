(function () {
    
    const model = {
        CELL_SIZE: 20,
        COLS: 20,
        ROWS: 20,

        snake: [],
        direction: { x: 1, y: 0 },
        nextDirection: { x: 1, y: 0 },
        apple: { x: 0, y: 0 },
        score: 0,
        gameOver: false,

        reset: function () {
            this.snake = [
                { x: 10, y: 10 },
                { x: 9, y: 10 },
                { x: 8, y: 10 }
            ];
            this.direction = { x: 1, y: 0 };
            this.nextDirection = { x: 1, y: 0 };
            this.score = 0;
            this.gameOver = false;
            this.spawnApple();
            this.udar = 0;
        },

        spawnApple: function () {
            let newApple;
            let attempts = 0;
            do {
                newApple = {
                    x: Math.floor(Math.random() * this.COLS),
                    y: Math.floor(Math.random() * this.ROWS)
                };
                attempts++;
            } while (this.isOnSnake(newApple) && attempts < 1000);
            this.apple = newApple;
        },

        isOnSnake: function (pos) {
            return this.snake.some(function (seg) {
                return seg.x === pos.x && seg.y === pos.y;
            });
        },

        moveSnake: function () {
            this.direction = { ...this.nextDirection };
            const head = this.snake[0];
            let newHead = {
                x: head.x + this.direction.x,
                y: head.y + this.direction.y
            };

            if (newHead.x < 0 || newHead.x >= this.COLS || newHead.y < 0 || newHead.y >= this.ROWS) {
                

                this.direction.x = - this.direction.x;
                this.direction.y = - this.direction.y;
                this.udar = this.snake.length;

                this.nextDirection = {...this.direction };

                


                newHead = {
                    x: head.x + this.direction.x,
                    y: head.y + this.direction.y 
                }
                this.snake.unshift(newHead);
                this.snake.pop();
                return true;

            }
            


            this.snake.unshift(newHead);
            this.snake.pop();
            return false;
        },

        growSnake: function () {
            
        },

        checkCollision: function () {
            const head = this.snake[0];

            
           

            
            
                for (let i = 1; i < this.snake.length; i++) {
                if (this.snake[i].x === head.x && this.snake[i].y === head.y) {
                    return true;
                }
            }
            
            
            return false;
        },

        checkApple: function () {
            const head = this.snake[0];
            if (head.x === this.apple.x && head.y === this.apple.y) {
                this.score++;
                this.spawnApple();
                return true;
            }
            return false;
        },

        setDirection: function (dx, dy) {
            
            if (this.direction.x === -dx && this.direction.y === -dy) return;
            if (this.direction.x === dx && this.direction.y === dy) return;
            this.nextDirection = { x: dx, y: dy };
        }
    };

    
    const view = {
        canvas: document.getElementById('canvas'),
        ctx: document.getElementById('canvas').getContext('2d'),
        scoreEl: document.getElementById('score'),
        messageEl: document.getElementById('message'),

        clear: function () {
            this.ctx.fillStyle = '#0f3460';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        },

        drawGrid: function () {
            this.ctx.strokeStyle = 'rgba(255,255,255,0.05)';
            this.ctx.lineWidth = 1;
            for (let i = 0; i <= 20; i++) {
                this.ctx.beginPath();
                this.ctx.moveTo(i * 20, 0);
                this.ctx.lineTo(i * 20, 400);
                this.ctx.stroke();
                this.ctx.beginPath();
                this.ctx.moveTo(0, i * 20);
                this.ctx.lineTo(400, i * 20);
                this.ctx.stroke();
            }
        },

        drawSnake: function (snake) {
            snake.forEach(function (seg, i) {
                this.ctx.fillStyle = i === 0 ? '#4ecca3' : '#2ecc71';
                this.ctx.fillRect(
                    seg.x * 20 + 1,
                    seg.y * 20 + 1,
                    18,
                    18
                );
            }, this);
        },

        drawApple: function (apple) {
            this.ctx.fillStyle = '#e94560';
            this.ctx.beginPath();
            this.ctx.arc(
                apple.x * 20 + 10,
                apple.y * 20 + 10,
                8,
                0,
                Math.PI * 2
            );
            this.ctx.fill();
        },

        updateScore: function (score) {
            this.scoreEl.textContent = score;
        },

        showMessage: function (text) {
            this.messageEl.textContent = text;
        },

        clearMessage: function () {
            this.messageEl.textContent = '';
        }
    };

    
    const controller = {
        MOVE_INTERVAL: 150,
        lastMoveTime: 0,
        animationId: null,

        start: function () {
            model.reset();
            view.updateScore(model.score);
            view.showMessage('');
            this.lastMoveTime = performance.now();
            this.loop();
        },

        stop: function () {
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
                this.animationId = null;
            }
        },

        loop: function (currentTime) {
            if (currentTime === undefined) currentTime = performance.now();

            
            if (currentTime - this.lastMoveTime >= this.MOVE_INTERVAL) {
                this.lastMoveTime = currentTime;
                this.update();
            }

            this.draw();

            if (!model.gameOver) {
                this.animationId = requestAnimationFrame(this.loop.bind(this));
            }
        },

        update: function () {
            model.moveSnake();

            const wasBounce = model.moveSnake(); // Получаем true, если был разворот

            if (!wasBounce && model.checkCollision()) {
                model.gameOver = true;
                view.showMessage('Игра окончена! Счёт: ' + model.score);
                return;
            }

            if (model.checkApple()) {
                
                const tail = model.snake[model.snake.length - 1];
                model.snake.push({ x: tail.x, y: tail.y });
                view.updateScore(model.score);
            }
        },

        draw: function () {
            view.clear();
            view.drawGrid();
            view.drawApple(model.apple);
            view.drawSnake(model.snake);
        },

        handleKey: function (e) {
            switch (e.key) {
                case 'ArrowUp':    model.setDirection(0, -1); break;
                case 'ArrowDown':  model.setDirection(0, 1);  break;
                case 'ArrowLeft':  model.setDirection(-1, 0); break;
                case 'ArrowRight': model.setDirection(1, 0);  break;
            }
        }
    };

    
    document.addEventListener('keydown', function (e) {
        controller.handleKey(e);
    });

    document.getElementById('restart-btn').addEventListener('click', function () {
        controller.stop();
        controller.start();
    });

    controller.start();

})();