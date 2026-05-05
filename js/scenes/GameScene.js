class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
        this.gold = GAME_CONFIG.startGold;
        this.life = GAME_CONFIG.maxLife;
        this.level = 1;
        this.wave = 0;
        this.towers = [];
        this.monsters = [];
        this.bullets = [];
        this.selectedTower = null;
        this.gameOver = false;
    }

    create() {
        this.createMap();
        this.createUI();
        this.createTowerSelection();
        this.startWave();

        this.input.on('pointerdown', (pointer) => {
            if (this.selectedTower && pointer.y < GAME_CONFIG.height - 100) {
                this.placeTower(pointer.x, pointer.y);
            }
        });

        this.time.addEvent({
            delay: 1000,
            callback: this.updateGame,
            callbackScope: this,
            loop: true
        });
    }

    update(time, delta) {
        if (this.gameOver) return;

        this.monsters.forEach(monster => {
            if (monster.active) monster.update(time, delta);
        });

        this.bullets.forEach(bullet => {
            if (bullet.active) bullet.update(time, delta);
        });
    }

    createMap() {
        this.add.rectangle(GAME_CONFIG.width/2, GAME_CONFIG.height/2 - 50, GAME_CONFIG.width, GAME_CONFIG.height - 100, 0x165d34);
        
        for (let row = 0; row < GAME_CONFIG.rows; row++) {
            for (let col = 3; col < GAME_CONFIG.cols; col++) {
                this.add.rectangle(
                    col * GAME_CONFIG.gridSize + GAME_CONFIG.gridSize/2,
                    row * GAME_CONFIG.gridSize + GAME_CONFIG.gridSize/2,
                    GAME_CONFIG.gridSize - 2,
                    GAME_CONFIG.gridSize - 2,
                    0x267d44,
                    0.5
                );
            }
        }

        for (let row = 0; row < GAME_CONFIG.rows; row++) {
            this.add.rectangle(
                GAME_CONFIG.width - 20,
                row * GAME_CONFIG.gridSize + GAME_CONFIG.gridSize/2,
                40,
                GAME_CONFIG.gridSize,
                0x666666
            );
        }
    }

    createUI() {
        this.add.rectangle(GAME_CONFIG.width/2, GAME_CONFIG.height - 50, GAME_CONFIG.width, 100, 0x0f3434);
        
        this.goldText = this.add.text(20, GAME_CONFIG.height - 70, `金币: ${this.gold}`, {
            fontSize: '24px',
            fill: '#f7d71e',
            fontWeight: 'bold'
        });

        this.lifeText = this.add.text(200, GAME_CONFIG.height - 70, `生命值: ${this.life}`, {
            fontSize: '24px',
            fill: '#e94560',
            fontWeight: 'bold'
        });

        this.levelText = this.add.text(400, GAME_CONFIG.height - 70, `关卡: ${this.level}`, {
            fontSize: '24px',
            fill: '#4ecdc4',
            fontWeight: 'bold'
        });

        this.waveText = this.add.text(550, GAME_CONFIG.height - 70, `波数: ${this.wave}/${GAME_CONFIG.levels[this.level-1].waves}`, {
            fontSize: '24px',
            fill: '#ffffff',
            fontWeight: 'bold'
        });
    }

    createTowerSelection() {
        GAME_CONFIG.towerTypes.forEach((tower, index) => {
            const x = 750 + index * 110;
            const y = GAME_CONFIG.height - 50;

            const btn = this.add.rectangle(x, y, 100, 80, tower.color)
                .setInteractive()
                .setData('towerType', tower)
                .on('pointerdown', () => {
                    this.selectedTower = tower;
                    this.towerButtons.forEach(b => b.setStrokeStyle(0));
                    btn.setStrokeStyle(4, 0xffffff);
                });

            this.add.text(x, y - 20, tower.name, {
                fontSize: '14px',
                fill: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);

            this.add.text(x, y + 10, `${tower.cost} G`, {
                fontSize: '16px',
                fill: '#f7d71e',
                fontWeight: 'bold'
            }).setOrigin(0.5);

            if (!this.towerButtons) this.towerButtons = [];
            this.towerButtons.push(btn);
        });
    }

    placeTower(x, y) {
        const col = Math.floor(x / GAME_CONFIG.gridSize);
        const row = Math.floor(y / GAME_CONFIG.gridSize);

        if (col < 3 || col >= GAME_CONFIG.cols || row <0 || row >= GAME_CONFIG.rows) return;

        const exists = this.towers.some(t => t.row === row && t.col === col);
        if (exists) return;

        if (this.gold < this.selectedTower.cost) return;

        this.gold -= this.selectedTower.cost;
        this.updateUI();

        const tower = new GiftTower(this, 
            col * GAME_CONFIG.gridSize + GAME_CONFIG.gridSize/2,
            row * GAME_CONFIG.gridSize + GAME_CONFIG.gridSize/2,
            this.selectedTower
        );
        tower.row = row;
        tower.col = col;
        this.towers.push(tower);
    }

    startWave() {
        if (this.wave >= GAME_CONFIG.levels[this.level-1].waves) {
            this.level++;
            if (this.level > GAME_CONFIG.levels.length) {
                this.scene.start('EndScene', { win: true, score: this.gold * this.level });
                return;
            }
            this.wave = 0;
        }

        this.wave++;
        this.updateUI();

        const levelConfig = GAME_CONFIG.levels[this.level-1];
        let monsterCount = 0;

        this.time.addEvent({
            delay: levelConfig.interval,
            repeat: levelConfig.monstersPerWave -1,
            startAt: 0,
            callback: () => {
                const monsterType = Phaser.Utils.Array.GetRandom(levelConfig.monsterTypes);
                const config = GAME_CONFIG.monsterTypes.find(m => m.id === monsterType);
                const row = Phaser.Math.Between(0, GAME_CONFIG.rows -1);
                const monster = new Monster(this, GAME_CONFIG.width, row * GAME_CONFIG.gridSize + GAME_CONFIG.gridSize/2, config);
                this.monsters.push(monster);
                monsterCount++;

                if (monsterCount >= levelConfig.monstersPerWave) {
                    this.time.delayedCall(5000, () => this.startWave());
                }
            }
        });
    }

    updateGame() {
        if (this.gameOver) return;

        this.monsters = this.monsters.filter(m => m.active);
        this.towers.forEach(t => t.update(this.monsters));
        this.bullets = this.bullets.filter(b => b.active);

        this.monsters.forEach(monster => {
            if (monster.x <= 0) {
                this.life -= monster.damage;
                monster.destroy();
                this.updateUI();

                if (this.life <= 0) {
                    this.gameOver = true;
                    this.scene.start('EndScene', { win: false, score: this.gold * this.level });
                }
            }
        });
    }

    updateUI() {
        this.goldText.setText(`金币: ${this.gold}`);
        this.lifeText.setText(`生命值: ${this.life}`);
        this.levelText.setText(`关卡: ${this.level}`);
        this.waveText.setText(`波数: ${this.wave}/${GAME_CONFIG.levels[this.level-1].waves}`);
    }

    addGold(amount) {
        this.gold += amount;
        this.updateUI();
    }
}
