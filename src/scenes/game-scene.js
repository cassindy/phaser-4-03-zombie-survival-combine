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
  /** @type {string | null} */
  #gameScene = null;
  /**
   * @public
   * Tied to the Phaser Scene lifecycle. Will run one time after the PRELOAD
   * logic is finished. Runs each time the Phaser Scene restarts.
   * @returns {void}
   */
  create() {
    // 抓出game的尺寸，確定是橫向還是直向
    const gameWidth = this.scale.width;
    const gameHeight = this.scale.height;
    console.log(`GameScene create: ${gameWidth} x ${gameHeight}`);
    if (gameWidth / gameHeight > 1) {
      console.log('GameScene create: Landscape');
      this.#gameScene = 'landscape';
    } else {
      console.log('GameScene create: Portrait');
      this.#gameScene = 'portrait';
    }

    // add game background
    this.#background = this.add.image(this.scale.width / 2, this.scale.height / 2, ASSET_KEYS.BACKGROUND);
    this.#background.setDisplaySize(this.scale.width, this.scale.height);
    this.scale.on('resize', (gameSize) => {
      this.resize(gameSize);
    });

    this.#stoneslot = this.add.image(this.scale.width / 2, this.scale.height / 2, ASSET_KEYS.STONESLOTS);

    // add Nav bar
  }
  update() {}
  resize(gameSize) {
    this.#background.setDisplaySize(gameSize.width, gameSize.height);
    this.#background.setPosition(gameSize.width / 2, gameSize.height / 2);
    console.log(`GameScene resize: ${gameSize.width} x ${gameSize.height}`);
  }
}
