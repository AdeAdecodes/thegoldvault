import { IAssetRepository } from '../../domain/repositories/IAssetRepository';
import { Asset, AssetStatus } from '../../domain/entities/Asset';
import { db } from '../db/InMemoryDatabase';

export class InMemoryAssetRepository implements IAssetRepository {
  async findById(id: string): Promise<Asset | null> {
    return db.assets.find(a => a.id === id) || null;
  }

  async findAll(): Promise<Asset[]> {
    return [...db.assets];
  }

  async findByUser(userId: string): Promise<Asset[]> {
    return db.assets.filter(a => a.userId === userId);
  }

  async create(asset: Asset): Promise<Asset> {
    db.assets.push(asset);
    return asset;
  }

  async update(id: string, updateData: Partial<Asset>): Promise<Asset> {
    const index = db.assets.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error(`Asset with id ${id} not found`);
    }
    
    const updatedAsset = { 
      ...db.assets[index], 
      ...updateData,
      updatedAt: new Date()
    };
    
    db.assets[index] = updatedAsset;
    return updatedAsset;
  }

  async findByStatus(status: AssetStatus): Promise<Asset[]> {
    return db.assets.filter(a => a.status === status);
  }
}
