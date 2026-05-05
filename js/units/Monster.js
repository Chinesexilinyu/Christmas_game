class Monster extends Phaser.GameObjects.Rectangle {
    constructor(scene, x, y, config) {
        super(scene, x, y, 50, 50, config.color);
        scene.add.existing(this);
        this.config = config;
        this.health = config.health;
        this.maxHealth = config.health;
        this.speed = config.speed;
        this.damage = config.damage;
        this.reward = config.reward;
        this.scene = scene;

        this.healthBar = scene.add.rectangle(x, y - 30, 50, 6, 0xe94560);
        this.healthBarBg = scene.add.rectangle(x, y - 30, 50, 6, 0x333333);
    }

    update(time, delta) {
        this.x -= this.speed * delta / 1000;
        this.healthBar.x = this.x;
        this.healthBarBg.x = this.x;
        this.healthBar.width = (this.health / this.maxHealth) * 50;
    }

    takeDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.scene.addGold(this.reward);
            this.healthBar.destroy();
            this.healthBarBg.destroy();
            this.destroy();
        }
    }
}
