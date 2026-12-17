import { InMemoryAssetRepository } from '../../infrastructure/repositories/InMemoryAssetRepository';
import { AssetService } from './AssetService';

const assetRepo = new InMemoryAssetRepository();
export const assetService = new AssetService(assetRepo);
