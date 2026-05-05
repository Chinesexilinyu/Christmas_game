class EndScene extends Phaser.Scene {
    constructor() {
        super('EndScene');
    }

    init(data) {
        this.win = data.win;
        this.score = data.score || 0;
    }

    create() {
        this.add.rectangle(GAME_CONFIG.width/2, GAME_CONFIG.height/2, GAME_CONFIG.width, GAME_CONFIG.height, 0x1a1a2e);
        
        const title = this.win ? '恭喜你通关了！' : '游戏结束';
        const color = this.win ? '#6bcb77' : '#e94560';

        this.add.text(GAME_CONFIG.width/2, 150, title, {
            fontSize: '72px',
            fill: color,
            fontWeight: 'bold',
            stroke: '#ffffff',
            strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(GAME_CONFIG.width/2, 250, `最终得分: ${this.score}`, {
            fontSize: '36px',
            fill: '#f7d71e',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        if (!this.win) {
            this.add.text(GAME_CONFIG.width/2, 320, '怪物偷走了你的圣诞礼物，下次加油哦！', {
                fontSize: '24px',
                fill: '#ffffff'
            }).setOrigin(0.5);
        } else {
            this.add.text(GAME_CONFIG.width/2, 320, '你成功保护了所有的圣诞礼物！', {
                fontSize: '24px',
                fill: '#ffffff'
            }).setOrigin(0.5);
        }

        const restartBtn = this.add.rectangle(GAME_CONFIG.width/2, 450, 250, 70, 0x4ecdc4)
            .setInteractive()
            .on('pointerdown', () => {
                this.scene.start('GameScene');
            })
            .on('pointerover', () => restartBtn.setFillStyle(0x6edee4))
            .on('pointerout', () => restartBtn.setFillStyle(0x4ecdc4));

        this.add.text(GAME_CONFIG.width/2, 450, '重新开始', {
            fontSize: '32px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        const homeBtn = this.add.rectangle(GAME_CONFIG.width/2, 550, 250, 70, 0xe94560)
            .setInteractive()
            .on('pointerdown', () => {
                this.scene.start('StartScene');
            })
            .on('pointerover', () => homeBtn.setFillStyle(0xff6b81))
            .on('pointerout', () => homeBtn.setFillStyle(0xe94560));

        this.add.text(GAME_CONFIG.width/2, 550, '返回首页', {
            fontSize: '32px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);
    }
}
