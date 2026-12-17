export const ASSET_KEYS = Object.freeze({
  BACKGROUND: 'BACKGROUND',
  OBJECTS: 'OBJECTS',
  JAR: 'JAR',
  STONESLOTS: 'STONESLOTS',
  UIIconSheet: 'UIIconSheet',
  gNumberSheet: 'gNumberSheet',
});

export const IMAGE_ASSETS = [
  {
    assetKey: ASSET_KEYS.BACKGROUND,
    path: 'assets/images/background3.png',
  },
  {
    assetKey: ASSET_KEYS.JAR,
    path: 'assets/images/jar.png',
  },
];

export const TEXTURE_ATLAS_ASSETS = [
  {
    assetKey: ASSET_KEYS.OBJECTS,
    textureURL: 'assets/images/spritesheet.png',
    atlasURL: 'assets/images/spritesheet.json',
  },
  {
    assetKey: ASSET_KEYS.STONESLOTS,
    textureURL: 'assets/images/stonesheet.png',
    atlasURL: 'assets/images/stonesheet.json',
  },
  {
    assetKey: ASSET_KEYS.gNumberSheet,
    textureURL: 'assets/images/gNumberSheet.png',
    atlasURL: 'assets/images/gNumberSheet.json',
  },
  {
    assetKey: ASSET_KEYS.UIIconSheet,
    textureURL: 'assets/images/yNumberSheet.png',
    atlasURL: 'assets/images/yNumberSheet.json',
  },
];
