class GiftTower extends Phaser.GameObjects.Rectangle {
    constructor(scene, x, y, config) {
        super(scene, x, y, 60, 60, config.color);
        scene.add.existing(this);
        this.config = config;
        this.lastFired = 0;
        this.scene = scene;
    }

    update(monsters) {
        const now = Date.now();
        if (now - this.lastFired < this.config.fireRate) return;

        const target = this.findTarget(monsters);
        if (target) {
            this.fire(target);
            this.lastFired = now;
        }
    }

    findTarget(monsters) {
        for (const monster of monsters) {
            const distance = Phaser.Math.Distance.Between(this.x, this.y, monster.x, monster.y);
            if (distance <= this.config.range) {
                return monster;
            }
        }
        return null;
    }

    fire(target) {
        const bullet = new Bullet(this.scene, this.x, this.y, target, this.config);
        this.scene.bullets.push(bullet);
    }
}
