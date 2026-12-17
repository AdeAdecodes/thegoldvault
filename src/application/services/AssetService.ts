import { IAssetRepository } from '../../domain/repositories/IAssetRepository';
import { Asset, AssetStatus, AssetValuationLog, User } from '../../domain/entities/Asset';
import { getLiveGoldPrice } from './GoldPriceService';

export class AssetService {
  constructor(private assetRepo: IAssetRepository) {}

  async submitAsset(userId: string, data: Partial<Asset>): Promise<Asset> {
    const asset: Asset = {
      id: crypto.randomUUID(),
      userId,
      type: data.type || 'gold',
      weightGrams: data.weightGrams || 0,
      karat: data.karat,
      serialNumber: data.serialNumber,
      declaredValue: data.declaredValue || 0,
      status: AssetStatus.SUBMITTED,
      lockedByCredit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      valuationLogs: []
    };
    return this.assetRepo.create(asset);
  }

  async markReceived(assetId: string, actor: User): Promise<Asset> {
    if (actor.role !== 'TESTER' && actor.role !== 'ADMIN') {
        throw new Error('Unauthorized: Only Tester or Admin can receive assets');
    }
    
    const asset = await this.assetRepo.findById(assetId);
    if (!asset) throw new Error('Asset not found');
    
    if (asset.status !== AssetStatus.SUBMITTED) {
      throw new Error('Asset must be SUBMITTED to be received');
    }

    return this.assetRepo.update(assetId, { 
      status: AssetStatus.RECEIVED,
      updatedAt: new Date()
    });
  }

  async startTesting(assetId: string, actor: User): Promise<Asset> {
    if (actor.role !== 'TESTER') throw new Error('Only Tester can start testing');
    
    const asset = await this.assetRepo.findById(assetId);
    if (!asset) throw new Error('Asset not found');

    return this.assetRepo.update(assetId, { 
        status: AssetStatus.TESTING,
        testedBy: actor.id,
        updatedAt: new Date()
    });
  }

  async enterTestResultsAndValue(
    assetId: string, 
    actor: User, 
    results: { weightGrams: number; purityFactor: number; assayCertificateUrl?: string; ncr?: string }
  ): Promise<Asset> {
    if (actor.role !== 'TESTER') throw new Error('Only Tester can enter results');

    const asset = await this.assetRepo.findById(assetId);
    if (!asset) throw new Error('Asset not found');

    const goldPrice = getLiveGoldPrice();
    const valuation = results.weightGrams * goldPrice * results.purityFactor;

    const log: AssetValuationLog = {
      id: crypto.randomUUID(),
      assetId,
      goldPriceSnapshot: goldPrice,
      purityFactor: results.purityFactor,
      valuationAmount: valuation,
      createdBy: actor.id,
      createdAt: new Date()
    };

    const newLogs = [...(asset.valuationLogs || []), log];

    return this.assetRepo.update(assetId, {
      weightGrams: results.weightGrams,
      assayCertificateUrl: results.assayCertificateUrl,
      ncrRegistrationNumber: results.ncr,
      officialValuation: valuation,
      valuationLogs: newLogs,
      status: AssetStatus.VALUED,
      updatedAt: new Date()
    });
  }

  async approveCompliance(assetId: string, actor: User): Promise<Asset> {
    if (actor.role !== 'COMPLIANCE') throw new Error('Only Compliance officer can approve');

    const asset = await this.assetRepo.findById(assetId);
    if (!asset) throw new Error('Asset not found');
    
    if (asset.status !== AssetStatus.VALUED) {
      throw new Error('Asset must be VALUED before approval');
    }

    // ACTIVATION RULE: After compliance approval -> ACTIVE
    return this.assetRepo.update(assetId, {
      status: AssetStatus.ACTIVE,
      complianceCheckedBy: actor.id,
      approvedBy: actor.id,
      updatedAt: new Date()
    });
  }

  async getJewelWardrobe(userId: string): Promise<Asset[]> {
    const assets = await this.assetRepo.findByUser(userId);
    // Only assets with status = active see visible
    return assets.filter(a => a.status === AssetStatus.ACTIVE);
  }

  async getMarketplaceAssets(): Promise<Asset[]> {
      const allAssets = await this.assetRepo.findAll();
      // Only LISTED assets are visible in marketplace
      return allAssets.filter(a => a.status === AssetStatus.LISTED);
  }

  async getAllAssetsForAdmin(): Promise<Asset[]> {
    return this.assetRepo.findAll();
  }
}
