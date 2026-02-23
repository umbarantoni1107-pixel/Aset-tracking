import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster, toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAssets } from '@/hooks/useAssets';
import { useAuth } from '@/hooks/useAuth';
import { AssetForm } from '@/components/AssetForm';
import { AssetTable } from '@/components/AssetTable';
import { DisposalFormDialog } from '@/components/DisposalForm';
import { DisposalTable } from '@/components/DisposalTable';
import { RelocationFormDialog } from '@/components/RelocationForm';
import { RelocationHistory } from '@/components/RelocationHistory';
import { EditUserAssetDialog } from '@/components/EditUserAssetDialog';
import { ExportExcel } from '@/components/ExportExcel';
import { StatsCards } from '@/components/StatsCards';
import { LoginForm } from '@/components/LoginForm';
import { UserManagement } from '@/components/UserManagement';
import type { Asset, AssetFormData, DisposalFormData, RelocationFormData } from '@/types/asset';
import { 
  Package, 
  Trash2, 
  Plus, 
  History, 
  Users, 
  LogOut, 
  User, 
  Shield,
  MapPin
} from 'lucide-react';

function App() {
  const {
    assets,
    disposals,
    relocations,
    isLoaded: assetsLoaded,
    addAsset,
    updateAsset,
    deleteAsset,
    disposeAsset,
    restoreAsset,
    deleteDisposal,
    relocateAsset,
    getActiveAssets,
    getDisposedAssets,
  } = useAssets();

  const {
    users,
    isLoaded: authLoaded,
    isAuthenticated,
    currentUser,
    isAdmin,
    login,
    logout,
    addUser,
    updateUser,
    deleteUser,
  } = useAuth();

  const [disposalDialogOpen, setDisposalDialogOpen] = useState(false);
  const [relocationDialogOpen, setRelocationDialogOpen] = useState(false);
  const [editUserDialogOpen, setEditUserDialogOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [activeTab, setActiveTab] = useState('monitoring');

  if (!assetsLoaded || !authLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-gray-600">Memuat data...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={login} />;
  }

  const handleAddAsset = (data: AssetFormData) => {
    addAsset(data);
    toast.success('Aset berhasil ditambahkan', {
      description: `${data.namaAset} telah ditambahkan ke daftar aset.`,
    });
  };

  const handleUpdateAsset = (id: string, data: Partial<AssetFormData>) => {
    updateAsset(id, data);
    toast.success('Aset berhasil diperbarui', {
      description: 'Data aset telah diupdate.',
    });
  };

  const handleDeleteAsset = (id: string) => {
    deleteAsset(id);
    toast.success('Aset berhasil dihapus', {
      description: 'Data aset telah dihapus permanen.',
    });
  };

  const handleDisposeClick = (asset: Asset) => {
    setSelectedAsset(asset);
    setDisposalDialogOpen(true);
  };

  const handleDisposeSubmit = (data: DisposalFormData) => {
    disposeAsset(data);
    setDisposalDialogOpen(false);
    setSelectedAsset(null);
    toast.success('Aset berhasil dimusnahkan', {
      description: `${data.namaAset} telah dipindahkan ke daftar pemusnahan.`,
    });
  };

  const handleRelocateClick = (asset: Asset) => {
    setSelectedAsset(asset);
    setRelocationDialogOpen(true);
  };

  const handleRelocateSubmit = (data: RelocationFormData) => {
    relocateAsset(data);
    setRelocationDialogOpen(false);
    setSelectedAsset(null);
    toast.success('Aset berhasil direlokasi', {
      description: `${data.namaAset} dipindahkan dari ${data.penggunaLama} ke ${data.penggunaBaru}.`,
    });
  };

  const handleEditUserClick = (asset: Asset) => {
    setSelectedAsset(asset);
    setEditUserDialogOpen(true);
  };

  const handleEditUserSubmit = (assetId: string, newUser: string) => {
    updateAsset(assetId, { penggunaAset: newUser });
    setEditUserDialogOpen(false);
    setSelectedAsset(null);
    toast.success('Pengguna aset berhasil diperbarui');
  };

  const handleRestoreAsset = (assetId: string) => {
    restoreAsset(assetId);
    toast.success('Aset berhasil dikembalikan', {
      description: 'Aset telah dikembalikan ke status aktif.',
    });
  };

  const handleDeleteDisposal = (disposalId: string) => {
    deleteDisposal(disposalId);
    toast.success('Data pemusnahan dihapus', {
      description: 'Aset telah dikembalikan ke status aktif.',
    });
  };

  const handleAddUser = (data: Parameters<typeof addUser>[0]) => {
    try {
      addUser(data);
      toast.success('Pengguna berhasil ditambahkan');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Gagal menambahkan pengguna');
      throw error;
    }
  };

  const handleUpdateUser = (id: string, data: Parameters<typeof updateUser>[1]) => {
    updateUser(id, data);
    toast.success('Pengguna berhasil diperbarui');
  };

  const handleDeleteUser = (id: string) => {
    deleteUser(id);
    toast.success('Pengguna berhasil dihapus');
  };

  const activeAssets = getActiveAssets();
  const disposedAssets = getDisposedAssets();

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" richColors />

      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Sistem Monitoring Aset
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Kelola aset keluar masuk barang dengan mudah
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ExportExcel assets={assets} disposals={disposals} relocations={relocations} />
              
              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={isAdmin ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}>
                        {currentUser?.nama.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left hidden sm:block">
                      <p className="text-sm font-medium">{currentUser?.nama}</p>
                      <p className="text-xs text-gray-500">{isAdmin ? 'Admin' : 'User'}</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span>{currentUser?.nama}</span>
                      <span className="text-xs text-gray-500">{currentUser?.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center gap-2">
                    {isAdmin ? <Shield className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    Role: {isAdmin ? 'Administrator' : 'User'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-600 flex items-center gap-2">
                    <LogOut className="h-4 w-4" />
                    Keluar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Cards */}
        <div className="mb-6">
          <StatsCards assets={assets} disposals={disposals} relocations={relocations} />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 max-w-2xl">
            <TabsTrigger value="monitoring" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              <span className="hidden sm:inline">Monitoring</span>
              <span className="sm:hidden">Aset</span>
            </TabsTrigger>
            <TabsTrigger value="pemusnahan" className="flex items-center gap-2">
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Pemusnahan</span>
              <span className="sm:hidden">Musnah</span>
            </TabsTrigger>
            <TabsTrigger value="relokasi" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Riwayat Relokasi</span>
              <span className="sm:hidden">Relokasi</span>
            </TabsTrigger>
            {isAdmin && (
              <TabsTrigger value="pengguna" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Pengguna</span>
                <span className="sm:hidden">User</span>
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="monitoring" className="space-y-6">
            {/* Add Asset Form */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Tambah Aset Baru
                </h2>
              </div>
              <div className="p-4">
                <AssetForm onSubmit={handleAddAsset} />
              </div>
            </div>

            {/* Active Assets Table */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <AssetTable
                assets={activeAssets}
                onUpdate={handleUpdateAsset}
                onDelete={handleDeleteAsset}
                onDispose={handleDisposeClick}
                onRelocate={handleRelocateClick}
                onEditUser={handleEditUserClick}
                title={`Daftar Aset Aktif (${activeAssets.length})`}
              />
            </div>
          </TabsContent>

          <TabsContent value="pemusnahan" className="space-y-6">
            {/* Disposed Assets Info */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Trash2 className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-orange-900">
                    Informasi Pemusnahan
                  </h3>
                  <p className="text-sm text-orange-700 mt-1">
                    Halaman ini menampilkan daftar aset yang telah dimusnahkan
                    karena rusak atau mengalami pembaruan. Anda dapat mengembalikan
                    aset ke status aktif atau menghapus data pemusnahan.
                  </p>
                </div>
              </div>
            </div>

            {/* Disposal Table */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <DisposalTable
                disposals={disposals}
                disposedAssets={disposedAssets}
                onDelete={handleDeleteDisposal}
                onRestore={handleRestoreAsset}
                title={`Daftar Pemusnahan Aset (${disposals.length})`}
              />
            </div>
          </TabsContent>

          <TabsContent value="relokasi" className="space-y-6">
            {/* Relocation Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <History className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900">
                    Riwayat Relokasi Aset
                  </h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Halaman ini menampilkan riwayat relokasi aset dari satu pengguna
                    ke pengguna lain. Relokasi dapat dilakukan melalui menu Monitoring Aset.
                  </p>
                </div>
              </div>
            </div>

            {/* Relocation History */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <RelocationHistory relocations={relocations} />
            </div>
          </TabsContent>

          {isAdmin && (
            <TabsContent value="pengguna" className="space-y-6">
              {/* User Management Info */}
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-purple-900">
                      Manajemen Pengguna
                    </h3>
                    <p className="text-sm text-purple-700 mt-1">
                      Kelola pengguna yang dapat mengakses sistem. Admin dapat menambah,
                      mengedit, dan menghapus pengguna. User biasa hanya dapat mengakses
                      data monitoring aset.
                    </p>
                  </div>
                </div>
              </div>

              {/* User Management */}
              <div className="bg-white rounded-lg shadow-sm p-4">
                <UserManagement
                  users={users}
                  currentUser={currentUser}
                  onAddUser={handleAddUser}
                  onUpdateUser={handleUpdateUser}
                  onDeleteUser={handleDeleteUser}
                />
              </div>
            </TabsContent>
          )}
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            Sistem Monitoring Aset © {new Date().getFullYear()} | 
            Login sebagai: <strong>{currentUser?.nama}</strong> ({isAdmin ? 'Admin' : 'User'})
          </p>
        </div>
      </footer>

      {/* Disposal Dialog */}
      <DisposalFormDialog
        asset={selectedAsset}
        open={disposalDialogOpen}
        onOpenChange={setDisposalDialogOpen}
        onSubmit={handleDisposeSubmit}
      />

      {/* Relocation Dialog */}
      <RelocationFormDialog
        asset={selectedAsset}
        open={relocationDialogOpen}
        onOpenChange={setRelocationDialogOpen}
        onSubmit={handleRelocateSubmit}
      />

      {/* Edit User Dialog */}
      <EditUserAssetDialog
        asset={selectedAsset}
        open={editUserDialogOpen}
        onOpenChange={setEditUserDialogOpen}
        onSubmit={handleEditUserSubmit}
      />
    </div>
  );
}

export default App;
