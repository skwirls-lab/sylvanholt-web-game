import * as PIXI from 'pixi.js';
import { Tribe } from '../types/game';

/**
 * The PaperdollRenderer is responsible for managing the 17-layer 
 * visual representation of a character using PixiJS.
 */
export class PaperdollRenderer {
  private app: PIXI.Application;
  private container: PIXI.Container;
  private layers: Map<number, PIXI.Sprite> = new Map();
  private tribe: Tribe;

  /**
   * @param app The PIXI Application instance.
   * @param tribe The tribe of the character being rendered.
   */
  constructor(app: PIXI.Application, tribe: Tribe) {
    this.app = app;
    this.tribe = tribe;
    this.container = new PIXI.Container();
    this.app.stage.addChild(this.container);
  }

  /**
   * Clears the current character from the renderer.
   */
  public clear(): void {
    this.container.removeChildren();
    this.layers.clear();
  }

  /**
   * Loads and renders the character layers based on the provided asset manifest.
   * @param assetManifest A mapping of layer IDs to their texture URLs.
   */
  public async render(assetManifest: Record<number, string>): Promise<void> {
    // Sort manifest by layer ID to ensure correct stacking order
    const sortedLayerIds = Object.keys(asset_manifest)
      .map(Number)
      .sort((a, b) => a - b);

    for (const layerId of sortedLayerIds) {
      const textureUrl = asset_manifest[layerId];
      await this.addLayer(layerId, textureUrl);
    }
  }

  /**
   * Adds a single texture layer to the character stack.
   */
  private async addLayer(layerId: number, url: string): Promise<void> {
    try {
      const texture = await PIXI.Assets.load(url);
      const sprite = new PIXI.Sprite(texture);
      
      // Ensure the sprite is positioned at the center of the container
      sprite.anchor.set(0.5);
      
      this.container.addChild(sprite);
      this.layers.set(layerId, sprite);
    } catch (error) {
      console.error(`Failed to load paperdoll layer ${layerId} from ${url}:`, error);
    }
  }
}
