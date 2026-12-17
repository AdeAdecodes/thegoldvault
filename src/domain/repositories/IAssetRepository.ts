import { Asset, AssetStatus } from '../entities/Asset';

export interface IAssetRepository {
  findById(id: string): Promise<Asset | null>;
  findAll(): Promise<Asset[]>;
  findByUser(userId: string): Promise<Asset[]>;
  create(asset: Asset): Promise<Asset>;
  update(id: string, asset: Partial<Asset>): Promise<Asset>;
  findByStatus(status: AssetStatus): Promise<Asset[]>;
}
