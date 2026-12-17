'use server'

import { assetService } from '../application/services';
import { db } from '../infrastructure/db/InMemoryDatabase';
import { revalidatePath } from 'next/cache';

// Helper to get user by role for demo
const getActor = (role: 'USER' | 'TESTER' | 'COMPLIANCE' | 'ADMIN') => {
    return db.users.find(u => u.role === role)!; 
}

export async function submitAssetAction(formData: FormData) {
    const type = formData.get('type') as any;
    const weight = Number(formData.get('weight'));
    const declaredValue = Number(formData.get('declaredValue'));
    const serial = formData.get('serial') as string;
    
    await assetService.submitAsset('u1', {
        type,
        weightGrams: weight,
        declaredValue,
        serialNumber: serial
    });
    revalidatePath('/dashboard');
    revalidatePath('/wardrobe');
}

export async function receiveAssetAction(assetId: string) {
    const actor = getActor('ADMIN'); // Admin receives for now
    await assetService.markReceived(assetId, actor);
    revalidatePath('/dashboard');
}

export async function startTestingAction(assetId: string) {
    const actor = getActor('TESTER');
    await assetService.startTesting(assetId, actor);
    revalidatePath('/dashboard');
}

export async function enterValuationAction(assetId: string, formData: FormData) {
    const actor = getActor('TESTER');
    const weight = Number(formData.get('weight'));
    const purity = Number(formData.get('purity'));
    
    await assetService.enterTestResultsAndValue(assetId, actor, {
        weightGrams: weight,
        purityFactor: purity
    });
    revalidatePath('/dashboard');
}

export async function approveComplianceAction(assetId: string) {
    const actor = getActor('COMPLIANCE');
    await assetService.approveCompliance(assetId, actor);
    revalidatePath('/dashboard');
    revalidatePath('/wardrobe');
}
