import Phaser from '../lib/phaser.js';
import { SCENE_KEYS } from '../common/scene-keys.js';
import { ASSET_KEYS } from '../common/assets.js';

const NavBar_Size = 120; // const NAV_SIZE = 120; // 導覽列厚度（橫向是寬度，直向是高度）

export class GameScene extends Phaser.Scene {
  constructor() {
    super({
      key: SCENE_KEYS.GAME_SCENE,
    });
  }

  /** @type {Phaser.GameObjects.Image |null} */
  #background = null;
  /** @type {string[]} */
  #UIIconFrames = [];
  /** @type {Phaser.GameObjects.Image[] | undefined} */
  #UIIconObjects;
  /** @type {Phaser.GameObjects.Image |null} */
  #stoneslot = null;
  /** @type {'landscape' | 'portrait' | null} */
  #gameScene = null;
  /** @type {Phaser.GameObjects.Container | null} */
  #NavBar = null;

  /**
   * @public
   * Tied to the Phaser Scene lifecycle. Will run one time after the PRELOAD
   * logic is finished. Runs each time the Phaser Scene restarts.
   * @returns {void}
   */
  create() {
    // add game background
    this.#background = this.add.image(0, 0, ASSET_KEYS.BACKGROUND);

    // gameScene resize
    this.scale.on('resize', this.#resize, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.#resize, this);
    });

    // add Nav bar , add Nav UI Icons
    // this.#stoneslot = this.add.image(0, 0, ASSET_KEYS.STONESLOTS);
    this.#UIIconFrames = this.textures.get(ASSET_KEYS.UIIconSheet).getFrameNames();
    // console.log(this.#UIIconFrames);
    this.#UIIconObjects = [];
    this.#NavBar = this.add.container();
    for (let i = 0; i < this.#UIIconFrames.length; i++) {
      const icon = this.add.image(0, 0, ASSET_KEYS.UIIconSheet, this.#UIIconFrames[i]);
      this.#UIIconObjects.push(icon);
      this.#NavBar.add(icon);
      console.log(`GameScene create: ${this.#UIIconFrames[i]}`);
    }

    // this.#NavBar.add([this.#stoneslot]);

    // this.#background.setDisplaySize(this.scale.width, this.scale.height);
    this.#LayoutResize(this.scale.width, this.scale.height);
  }
  update() {}

  /**
   * @param {Phaser.Structs.Size} gameSize
   * @returns {void}
   */
  #resize(gameSize) {
    this.#LayoutResize(gameSize.width, gameSize.height);
  }

  /**
   * @param {number} gameWidth
   * @param {number} gameHeight
   * @returns {void}
   */
  #LayoutResize(gameWidth, gameHeight) {
    if (this.#background) {
      // 抓出game的尺寸，確定是橫向還是直向
      // const gameWidth = this.scale.width;
      // const gameHeight = this.scale.height;
      // console.log(`GameScene create: ${gameWidth} x ${gameHeight}`);
      if (gameWidth / gameHeight > 1) {
        // console.log('GameScene create: Landscape');
        this.#gameScene = 'landscape';
        this.#NavBar?.setSize(gameWidth, NavBar_Size);
        // this.#stoneslot?.setDisplaySize(gameWidth, NavBar_Size);
        // this.#stoneslot?.setPosition(gameWidth / 2, NavBar_Size / 2);
      } else {
        // console.log('GameScene create: Portrait');
        this.#gameScene = 'portrait';
        this.#NavBar?.setSize(NavBar_Size, gameHeight);
        // this.#stoneslot?.setDisplaySize(NavBar_Size, gameHeight);
        // this.#stoneslot?.setPosition(NavBar_Size / 2, gameWidth / 2);
      }

      this.#background.setDisplaySize(gameWidth, gameHeight);
      this.#background.setPosition(gameWidth / 2, gameHeight / 2);
      // console.log(`GameScene resize: ${gameWidth} x ${gameHeight}`);
    }

    for (let i = 0; i < this.#UIIconObjects.length; i++) {
      const icon = this.#UIIconObjects[i];
      if (this.#gameScene === 'landscape') {
        icon.setDisplaySize(NavBar_Size, NavBar_Size);
        icon.setPosition((i + 0.75) * 1.1 * NavBar_Size, NavBar_Size / 2);
      } else {
        icon.setDisplaySize(NavBar_Size, NavBar_Size);
        icon.setPosition(NavBar_Size / 2, (i + 0.75) * 1.1 * NavBar_Size);
      }
    }
  }
}
