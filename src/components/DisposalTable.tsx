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
import { Trash2, MoreVertical, Search, RotateCcw, Info, Skull } from 'lucide-react';
import type { Asset, AssetDisposal } from '@/types/asset';

interface DisposalTableProps {
  disposals: AssetDisposal[];
  disposedAssets: Asset[];
  onDelete: (disposalId: string) => void;
  onRestore?: (assetId: string) => void;
  title?: string;
}

export function DisposalTable({
  disposals,
  disposedAssets,
  onDelete,
  onRestore,
  title = 'Daftar Pemusnahan Aset',
}: DisposalTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingDisposal, setDeletingDisposal] = useState<AssetDisposal | null>(null);
  const [viewingDisposal, setViewingDisposal] = useState<AssetDisposal | null>(null);

  const filteredDisposals = disposals.filter(
    (disposal) =>
      disposal.namaAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disposal.nomorAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disposal.penggunaAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disposal.alasan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = () => {
    if (deletingDisposal) {
      onDelete(deletingDisposal.id);
      setDeletingDisposal(null);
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
    <div className="space-y-6">
      {/* Disposed Assets Summary */}
      {disposedAssets.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Skull className="h-4 w-4 text-gray-500" />
            Ringkasan Aset Dimusnahkan ({disposedAssets.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {disposedAssets.slice(0, 6).map((asset) => (
              <div key={asset.id} className="bg-white p-3 rounded border text-sm">
                <p className="font-medium truncate">{asset.namaAset}</p>
                <p className="text-gray-500 text-xs">{asset.nomorAset}</p>
                <p className="text-gray-500 text-xs">{asset.penggunaAset}</p>
              </div>
            ))}
            {disposedAssets.length > 6 && (
              <div className="bg-white p-3 rounded border text-sm flex items-center justify-center text-gray-500">
                +{disposedAssets.length - 6} aset lainnya
              </div>
            )}
          </div>
        </div>
      )}

      {/* Disposal History Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Cari pemusnahan..."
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
                <TableHead className="font-semibold">Tanggal Pemusnahan</TableHead>
                <TableHead className="font-semibold">Pengguna Aset</TableHead>
                <TableHead className="font-semibold">Alasan</TableHead>
                <TableHead className="font-semibold text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDisposals.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    {searchTerm ? 'Tidak ada data yang sesuai' : 'Belum ada data pemusnahan'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredDisposals.map((disposal, index) => (
                  <TableRow key={disposal.id} className="hover:bg-gray-50">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{disposal.namaAset}</TableCell>
                    <TableCell>{disposal.nomorAset}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">
                        {formatDate(disposal.tanggalPemusnahan)}
                      </Badge>
                    </TableCell>
                    <TableCell>{disposal.penggunaAset}</TableCell>
                    <TableCell>
                      <span className="truncate max-w-[150px] inline-block" title={disposal.alasan}>
                        {disposal.alasan}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => setViewingDisposal(disposal)}
                            className="cursor-pointer"
                          >
                            <Info className="mr-2 h-4 w-4" />
                            Detail
                          </DropdownMenuItem>
                          {onRestore && (
                            <DropdownMenuItem
                              onClick={() => onRestore(disposal.assetId)}
                              className="cursor-pointer text-blue-600"
                            >
                              <RotateCcw className="mr-2 h-4 w-4" />
                              Kembalikan ke Aktif
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={() => setDeletingDisposal(disposal)}
                            className="cursor-pointer text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!viewingDisposal} onOpenChange={() => setViewingDisposal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detail Pemusnahan</DialogTitle>
          </DialogHeader>
          {viewingDisposal && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Nama Aset</p>
                  <p className="font-medium">{viewingDisposal.namaAset}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nomor Aset</p>
                  <p className="font-medium">{viewingDisposal.nomorAset}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Pengguna</p>
                  <p className="font-medium">{viewingDisposal.penggunaAset}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tanggal Pemusnahan</p>
                  <p className="font-medium">{formatDate(viewingDisposal.tanggalPemusnahan)}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Alasan Pemusnahan</p>
                <p className="font-medium p-3 bg-gray-50 rounded mt-1">{viewingDisposal.alasan}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setViewingDisposal(null)}>Tutup</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deletingDisposal} onOpenChange={() => setDeletingDisposal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Konfirmasi Hapus</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus data pemusnahan untuk aset{' '}
              <strong>{deletingDisposal?.namaAset}</strong>? Aset akan dikembalikan ke
              status aktif.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingDisposal(null)}>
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
