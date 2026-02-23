import { useState, useEffect, useCallback } from 'react';
import type { Asset, AssetDisposal, AssetRelocation, AssetFormData, DisposalFormData, RelocationFormData } from '@/types/asset';

const ASSETS_STORAGE_KEY = 'asset_monitoring_data';
const DISPOSALS_STORAGE_KEY = 'asset_disposal_data';
const RELOCATIONS_STORAGE_KEY = 'asset_relocation_data';

export function useAssets() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [disposals, setDisposals] = useState<AssetDisposal[]>([]);
  const [relocations, setRelocations] = useState<AssetRelocation[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedAssets = localStorage.getItem(ASSETS_STORAGE_KEY);
    const storedDisposals = localStorage.getItem(DISPOSALS_STORAGE_KEY);
    const storedRelocations = localStorage.getItem(RELOCATIONS_STORAGE_KEY);
    
    if (storedAssets) {
      try {
        setAssets(JSON.parse(storedAssets));
      } catch (e) {
        console.error('Error parsing assets:', e);
      }
    }
    
    if (storedDisposals) {
      try {
        setDisposals(JSON.parse(storedDisposals));
      } catch (e) {
        console.error('Error parsing disposals:', e);
      }
    }

    if (storedRelocations) {
      try {
        setRelocations(JSON.parse(storedRelocations));
      } catch (e) {
        console.error('Error parsing relocations:', e);
      }
    }
    
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(ASSETS_STORAGE_KEY, JSON.stringify(assets));
    }
  }, [assets, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(DISPOSALS_STORAGE_KEY, JSON.stringify(disposals));
    }
  }, [disposals, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(RELOCATIONS_STORAGE_KEY, JSON.stringify(relocations));
    }
  }, [relocations, isLoaded]);

  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  const addAsset = useCallback((data: AssetFormData) => {
    const newAsset: Asset = {
      id: generateId(),
      ...data,
      status: 'aktif',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setAssets(prev => [newAsset, ...prev]);
    return newAsset;
  }, []);

  const updateAsset = useCallback((id: string, data: Partial<AssetFormData>) => {
    setAssets(prev =>
      prev.map(asset =>
        asset.id === id 
          ? { ...asset, ...data, updatedAt: new Date().toISOString() } 
          : asset
      )
    );
  }, []);

  const deleteAsset = useCallback((id: string) => {
    setAssets(prev => prev.filter(asset => asset.id !== id));
    // Also remove related disposals and relocations
    setDisposals(prev => prev.filter(d => d.assetId !== id));
    setRelocations(prev => prev.filter(r => r.assetId !== id));
  }, []);

  const disposeAsset = useCallback((data: DisposalFormData) => {
    const newDisposal: AssetDisposal = {
      id: generateId(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    
    // Update asset status to dimusnahkan
    setAssets(prev =>
      prev.map(asset =>
        asset.id === data.assetId 
          ? { ...asset, status: 'dimusnahkan', updatedAt: new Date().toISOString() } 
          : asset
      )
    );
    
    setDisposals(prev => [newDisposal, ...prev]);
    return newDisposal;
  }, []);

  const restoreAsset = useCallback((assetId: string) => {
    // Remove from disposals
    setDisposals(prev => prev.filter(d => d.assetId !== assetId));
    
    // Update asset status back to aktif
    setAssets(prev =>
      prev.map(asset =>
        asset.id === assetId 
          ? { ...asset, status: 'aktif', updatedAt: new Date().toISOString() } 
          : asset
      )
    );
  }, []);

  const deleteDisposal = useCallback((disposalId: string) => {
    const disposal = disposals.find(d => d.id === disposalId);
    if (disposal) {
      // Restore asset status
      setAssets(prev =>
        prev.map(asset =>
          asset.id === disposal.assetId 
            ? { ...asset, status: 'aktif', updatedAt: new Date().toISOString() } 
            : asset
        )
      );
    }
    setDisposals(prev => prev.filter(d => d.id !== disposalId));
  }, [disposals]);

  // Relocation functions
  const relocateAsset = useCallback((data: RelocationFormData) => {
    const newRelocation: AssetRelocation = {
      id: generateId(),
      ...data,
      createdAt: new Date().toISOString(),
    };

    // Update asset pengguna
    setAssets(prev =>
      prev.map(asset =>
        asset.id === data.assetId 
          ? { 
              ...asset, 
              penggunaAset: data.penggunaBaru, 
              updatedAt: new Date().toISOString() 
            } 
          : asset
      )
    );

    setRelocations(prev => [newRelocation, ...prev]);
    return newRelocation;
  }, []);

  const deleteRelocation = useCallback((relocationId: string) => {
    setRelocations(prev => prev.filter(r => r.id !== relocationId));
  }, []);

  const getActiveAssets = useCallback(() => {
    return assets.filter(asset => asset.status === 'aktif');
  }, [assets]);

  const getDisposedAssets = useCallback(() => {
    return assets.filter(asset => asset.status === 'dimusnahkan');
  }, [assets]);

  const getRelocationsByAsset = useCallback((assetId: string) => {
    return relocations.filter(r => r.assetId === assetId).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [relocations]);

  return {
    assets,
    disposals,
    relocations,
    isLoaded,
    addAsset,
    updateAsset,
    deleteAsset,
    disposeAsset,
    restoreAsset,
    deleteDisposal,
    relocateAsset,
    deleteRelocation,
    getActiveAssets,
    getDisposedAssets,
    getRelocationsByAsset,
  };
}
