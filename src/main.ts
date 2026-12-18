import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, RENDER_DPR } from './config/constants';
import { PreloadScene } from './scenes/PreloadScene';
import { TitleScene } from './scenes/TitleScene';
import { LevelSelectScene } from './scenes/LevelSelectScene';
import { GameScene } from './scenes/GameScene';

// Ensure all Phaser Text objects automatically render at crisp Retina DPR
const origTextFactory = Phaser.GameObjects.GameObjectFactory.prototype.text;
Phaser.GameObjects.GameObjectFactory.prototype.text = function (
  x: number,
  y: number,
  text: string | string[],
  style?: Phaser.Types.GameObjects.Text.TextStyle
) {
  return origTextFactory.call(this, x, y, text, {
    resolution: RENDER_DPR,
    ...style,
  });
};

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#87CEEB',
  render: {
    antialias: true,
    antialiasGL: true,
    mipmapFilter: 'LINEAR',
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_HORIZONTALLY,
    width: Math.round(GAME_WIDTH * RENDER_DPR),
    height: Math.round(GAME_HEIGHT * RENDER_DPR),
  },
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
  scene: [PreloadScene, TitleScene, LevelSelectScene, GameScene],
};

new Phaser.Game(config);
