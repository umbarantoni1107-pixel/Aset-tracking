import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Pencil, Trash2, MoreVertical, Skull, Search, UserCog, MapPin } from 'lucide-react';
import type { Asset, AssetFormData } from '@/types/asset';
import { AssetForm } from './AssetForm';

interface AssetTableProps {
  assets: Asset[];
  onUpdate: (id: string, data: Partial<AssetFormData>) => void;
  onDelete: (id: string) => void;
  onDispose: (asset: Asset) => void;
  onRelocate?: (asset: Asset) => void;
  onEditUser?: (asset: Asset) => void;
  showActions?: boolean;
  title?: string;
}

export function AssetTable({
  assets,
  onUpdate,
  onDelete,
  onDispose,
  onRelocate,
  onEditUser,
  showActions = true,
  title = 'Daftar Aset',
}: AssetTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [deletingAsset, setDeletingAsset] = useState<Asset | null>(null);

  const filteredAssets = assets.filter(
    (asset) =>
      asset.namaAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.nomorAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.penggunaAset.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdate = (data: AssetFormData) => {
    if (editingAsset) {
      onUpdate(editingAsset.id, data);
      setEditingAsset(null);
    }
  };

  const handleDelete = () => {
    if (deletingAsset) {
      onDelete(deletingAsset.id);
      setDeletingAsset(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Cari aset..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold">No</TableHead>
              <TableHead className="font-semibold">Nama Aset</TableHead>
              <TableHead className="font-semibold">Nomor Aset</TableHead>
              <TableHead className="font-semibold">Tanggal Masuk</TableHead>
              <TableHead className="font-semibold">Pengguna Aset</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              {showActions && <TableHead className="font-semibold text-right">Aksi</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAssets.length === 0 ? (
              <TableRow>
                <TableCell colSpan={showActions ? 7 : 6} className="text-center py-8 text-gray-500">
                  {searchTerm ? 'Tidak ada aset yang sesuai' : 'Belum ada data aset'}
                </TableCell>
              </TableRow>
            ) : (
              filteredAssets.map((asset, index) => (
                <TableRow key={asset.id} className="hover:bg-gray-50">
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">{asset.namaAset}</TableCell>
                  <TableCell>{asset.nomorAset}</TableCell>
                  <TableCell>{formatDate(asset.tanggalMasuk)}</TableCell>
                  <TableCell>{asset.penggunaAset}</TableCell>
                  <TableCell>
                    <Badge
                      variant={asset.status === 'aktif' ? 'default' : 'secondary'}
                      className={
                        asset.status === 'aktif'
                          ? 'bg-green-100 text-green-800 hover:bg-green-100'
                          : 'bg-gray-100 text-gray-800 hover:bg-gray-100'
                      }
                    >
                      {asset.status === 'aktif' ? 'Aktif' : 'Dimusnahkan'}
                    </Badge>
                  </TableCell>
                  {showActions && (
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => setEditingAsset(asset)}
                            className="cursor-pointer"
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Aset
                          </DropdownMenuItem>
                          {asset.status === 'aktif' && onEditUser && (
                            <DropdownMenuItem
                              onClick={() => onEditUser(asset)}
                              className="cursor-pointer"
                            >
                              <UserCog className="mr-2 h-4 w-4" />
                              Edit Pengguna
                            </DropdownMenuItem>
                          )}
                          {asset.status === 'aktif' && onRelocate && (
                            <DropdownMenuItem
                              onClick={() => onRelocate(asset)}
                              className="cursor-pointer text-blue-600"
                            >
                              <MapPin className="mr-2 h-4 w-4" />
                              Relokasi
                            </DropdownMenuItem>
                          )}
                          {asset.status === 'aktif' && (
                            <DropdownMenuItem
                              onClick={() => onDispose(asset)}
                              className="cursor-pointer text-orange-600"
                            >
                              <Skull className="mr-2 h-4 w-4" />
                              Musnahkan
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={() => setDeletingAsset(asset)}
                            className="cursor-pointer text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editingAsset} onOpenChange={() => setEditingAsset(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Aset</DialogTitle>
          </DialogHeader>
          {editingAsset && (
            <AssetForm
              initialData={editingAsset}
              onSubmit={handleUpdate}
              onCancel={() => setEditingAsset(null)}
              submitLabel="Update"
              title=""
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deletingAsset} onOpenChange={() => setDeletingAsset(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Konfirmasi Hapus</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus aset{' '}
              <strong>{deletingAsset?.namaAset}</strong>? Tindakan ini tidak dapat
              dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingAsset(null)}>
              Batal
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
