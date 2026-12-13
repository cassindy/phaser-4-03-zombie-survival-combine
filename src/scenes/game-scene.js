import Phaser from '../lib/phaser.js';
import { SCENE_KEYS } from '../common/scene-keys.js';
import { ASSET_KEYS } from '../common/assets.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({
      key: SCENE_KEYS.GAME_SCENE,
    });
  }

  /** @type {Phaser.GameObjects.Image |null} */
  #background = null;
  /** @type {Phaser.GameObjects.Image |null} */
  #stoneslot = null;
  /**
   * @public
   * Tied to the Phaser Scene lifecycle. Will run one time after the PRELOAD
   * logic is finished. Runs each time the Phaser Scene restarts.
   * @returns {void}
   */
  create() {
    // add game background
    this.#background = this.add.image(this.scale.width / 2, this.scale.height / 2, ASSET_KEYS.BACKGROUND);
    this.#background.setDisplaySize(this.scale.width, this.scale.height);
    this.scale.on('resize', (gameSize) => {
      this.resize(gameSize);
    });

    this.#stoneslot = this.add.image(this.scale.width / 2, this.scale.height / 2, ASSET_KEYS.STONESLOTS);
  }
  update() {}
  resize(gameSize) {
    this.#background.setDisplaySize(gameSize.width, gameSize.height);
    this.#background.setPosition(gameSize.width / 2, gameSize.height / 2);
    console.log(`GameScene resize: ${gameSize.width} x ${gameSize.height}`);
  }
}
