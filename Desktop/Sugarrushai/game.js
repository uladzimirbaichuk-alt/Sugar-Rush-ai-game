const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 400,
    height: 600,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    backgroundColor: '#34495e',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

function preload() {
    this.load.spritesheet(`candies`,`assets/candies.png`,{frameWidth: 64, frameHeight: 64})
}

function create() {
    this.add.sprite(200, 300, `candies`,0);
    console.log("Sugar Rush AI готова к работе!");
}

function update() {

}