import { Asset, AssetStatus, AssetValuationLog, User } from '../../domain/entities/Asset';

// Singleton in-memory database
class InMemoryDatabase {
  private static instance: InMemoryDatabase;
  
  public assets: Asset[] = [];
  public users: User[] = [
    { id: 'u1', name: 'John Doe', role: 'USER', email: 'john@example.com' },
    { id: 't1', name: 'Vault Tester', role: 'TESTER', email: 'tester@vault.com' },
    { id: 'c1', name: 'Compliance Officer', role: 'COMPLIANCE', email: 'compliance@vault.com' },
    { id: 'a1', name: 'Admin', role: 'ADMIN', email: 'admin@vault.com' }
  ];

  private constructor() {
    // Seed some initial data
    this.assets.push({
      id: 'a-1',
      userId: 'u1',
      type: 'gold',
      weightGrams: 100,
      karat: 24,
      declaredValue: 6000,
      status: AssetStatus.SUBMITTED,
      lockedByCredit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      valuationLogs: []
    });
  }

  public static getInstance(): InMemoryDatabase {
    if (!InMemoryDatabase.instance) {
      InMemoryDatabase.instance = new InMemoryDatabase();
    }
    return InMemoryDatabase.instance;
  }
}

export const db = InMemoryDatabase.getInstance();
