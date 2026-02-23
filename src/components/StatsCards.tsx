import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Trash2, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import type { Asset, AssetDisposal, AssetRelocation } from '@/types/asset';

interface StatsCardsProps {
  assets: Asset[];
  disposals: AssetDisposal[];
  relocations?: AssetRelocation[];
}

export function StatsCards({ assets, disposals, relocations = [] }: StatsCardsProps) {
  const totalAssets = assets.length;
  const activeAssets = assets.filter(a => a.status === 'aktif').length;
  const disposedAssets = assets.filter(a => a.status === 'dimusnahkan').length;
  const totalDisposals = disposals.length;
  const totalRelocations = relocations.length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Aset</CardTitle>
          <Package className="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalAssets}</div>
          <p className="text-xs text-muted-foreground">
            Seluruh aset tercatat
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Aset Aktif</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeAssets}</div>
          <p className="text-xs text-muted-foreground">
            Aset dalam penggunaan
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Dimusnahkan</CardTitle>
          <Trash2 className="h-4 w-4 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{disposedAssets}</div>
          <p className="text-xs text-muted-foreground">
            Aset dimusnahkan
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pemusnahan</CardTitle>
          <AlertCircle className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalDisposals}</div>
          <p className="text-xs text-muted-foreground">
            Riwayat pemusnahan
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Relokasi</CardTitle>
          <MapPin className="h-4 w-4 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalRelocations}</div>
          <p className="text-xs text-muted-foreground">
            Riwayat relokasi
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
