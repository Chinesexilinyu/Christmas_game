class Bullet extends Phaser.GameObjects.Circle {
    constructor(scene, x, y, target, config) {
        super(scene, x, y, 8, config.bulletColor);
        scene.add.existing(this);
        this.target = target;
        this.config = config;
        this.speed = 300;
        this.scene = scene;
    }

    update(time, delta) {
        if (!this.target.active) {
            this.destroy();
            return;
        }

        const angle = Phaser.Math.Angle.Between(this.x, this.y, this.target.x, this.target.y);
        this.x += Math.cos(angle) * this.speed * delta / 1000;
        this.y += Math.sin(angle) * this.speed * delta / 1000;

        const distance = Phaser.Math.Distance.Between(this.x, this.y, this.target.x, this.target.y);
        if (distance < 10) {
            this.hitTarget();
        }
    }

    hitTarget() {
        this.target.takeDamage(this.config.damage);
        
        if (this.config.areaDamage) {
            this.scene.monsters.forEach(monster => {
                const dist = Phaser.Math.Distance.Between(this.target.x, this.target.y, monster.x, monster.y);
                if (dist <= this.config.areaRadius) {
                    monster.takeDamage(this.config.damage * 0.5);
                }
            });
        }

        if (this.config.slowEffect) {
            this.target.speed = this.target.config.speed * this.config.slowEffect;
            this.scene.time.delayedCall(this.config.slowDuration, () => {
                if (this.target.active) {
                    this.target.speed = this.target.config.speed;
                }
            });
        }

        this.destroy();
    }
}
