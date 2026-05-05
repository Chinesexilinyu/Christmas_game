class StartScene extends Phaser.Scene {
    constructor() {
        super('StartScene');
    }

    preload() {
        this.load.image('santa', 'assets/santa.png');
    }

    create() {
        this.add.rectangle(GAME_CONFIG.width/2, GAME_CONFIG.height/2, GAME_CONFIG.width, GAME_CONFIG.height, 0x1a1a2e);
        
        this.add.text(GAME_CONFIG.width/2, 100, '拯救你的圣诞礼物', {
            fontSize: '64px',
            fill: '#e94560',
            fontWeight: 'bold',
            stroke: '#ffffff',
            strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(GAME_CONFIG.width/2, 200, '圣诞主题塔防游戏 · 玩法类似植物大战僵尸', {
            fontSize: '24px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        this.add.text(GAME_CONFIG.width/2, 280, '操作说明：', {
            fontSize: '28px',
            fill: '#f7d71e',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        const instructions = [
            '1. 点击下方礼物图标选择要放置的防御塔',
            '2. 点击地图空白格子放置礼物塔',
            '3. 消灭怪物获得金币，购买更多防御塔',
            '4. 阻止怪物到达左侧底线，保护你的礼物！'
        ];

        instructions.forEach((text, index) => {
            this.add.text(GAME_CONFIG.width/2, 330 + index * 40, text, {
                fontSize: '20px',
                fill: '#ffffff'
            }).setOrigin(0.5);
        });

        const startBtn = this.add.rectangle(GAME_CONFIG.width/2, 550, 250, 70, 0xe94560)
            .setInteractive()
            .on('pointerdown', () => {
                this.scene.start('GameScene');
            })
            .on('pointerover', () => startBtn.setFillStyle(0xff6b81))
            .on('pointerout', () => startBtn.setFillStyle(0xe94560));

        this.add.text(GAME_CONFIG.width/2, 550, '开始游戏', {
            fontSize: '32px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);
    }
}
