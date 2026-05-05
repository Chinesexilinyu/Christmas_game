const GAME_CONFIG = {
    width: 1200,
    height: 700,
    gridSize: 80,
    rows: 7,
    cols: 12,
    startGold: 150,
    maxLife: 10,
    towerTypes: [
        {
            id: 'candy',
            name: '糖果礼物',
            cost: 50,
            cooldown: 5000,
            damage: 10,
            range: 200,
            fireRate: 1000,
            color: 0xff6b6b,
            bulletColor: 0xffd93d
        },
        {
            id: 'snowman',
            name: '雪人礼物',
            cost: 75,
            cooldown: 7000,
            damage: 5,
            range: 180,
            fireRate: 1500,
            slowEffect: 0.5,
            slowDuration: 2000,
            color: 0x4ecdc4,
            bulletColor: 0xa8e6cf
        },
        {
            id: 'bomb',
            name: '炸弹礼物',
            cost: 125,
            cooldown: 15000,
            damage: 50,
            range: 150,
            fireRate: 2000,
            areaDamage: true,
            areaRadius: 100,
            color: 0xff9f43,
            bulletColor: 0xff6b6b
        },
        {
            id: 'tree',
            name: '圣诞树礼物',
            cost: 100,
            cooldown: 10000,
            damage: 0,
            range: 150,
            buffEffect: 1.2,
            color: 0x6bcb77,
            bulletColor: 0x95e1d3
        }
    ],
    monsterTypes: [
        {
            id: 'elf',
            name: '小精灵',
            health: 100,
            speed: 60,
            damage: 10,
            reward: 25,
            color: 0x9d65c9
        },
        {
            id: 'reindeer',
            name: '驯鹿怪物',
            health: 200,
            speed: 90,
            damage: 20,
            reward: 50,
            color: 0xd6806e
        },
        {
            id: 'yeti',
            name: '雪怪',
            health: 500,
            speed: 30,
            damage: 40,
            reward: 100,
            color: 0xe0e0e0
        },
        {
            id: 'thief',
            name: '圣诞怪盗',
            health: 150,
            speed: 120,
            damage: 15,
            reward: 75,
            stealGold: 20,
            color: 0x333333
        }
    ],
    levels: [
        {
            waves: 5,
            monstersPerWave: 5,
            monsterTypes: ['elf'],
            interval: 3000
        },
        {
            waves: 8,
            monstersPerWave: 6,
            monsterTypes: ['elf', 'reindeer'],
            interval: 2500
        },
        {
            waves: 10,
            monstersPerWave: 7,
            monsterTypes: ['elf', 'reindeer', 'yeti'],
            interval: 2000
        },
        {
            waves: 12,
            monstersPerWave: 8,
            monsterTypes: ['elf', 'reindeer', 'yeti', 'thief'],
            interval: 1800
        }
    ]
};
