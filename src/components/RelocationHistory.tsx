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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Search, History, ArrowRight } from 'lucide-react';
import type { AssetRelocation } from '@/types/asset';

interface RelocationHistoryProps {
  relocations: AssetRelocation[];
}

export function RelocationHistory({ relocations }: RelocationHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingRelocation, setViewingRelocation] = useState<AssetRelocation | null>(null);

  const filteredRelocations = relocations.filter(
    (relocation) =>
      relocation.namaAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      relocation.nomorAset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      relocation.penggunaLama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      relocation.penggunaBaru.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <History className="h-5 w-5 text-blue-600" />
          Riwayat Relokasi Aset
        </h2>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Cari riwayat relokasi..."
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
              <TableHead className="font-semibold">Pengguna Lama</TableHead>
              <TableHead className="font-semibold">Pengguna Baru</TableHead>
              <TableHead className="font-semibold">Tanggal Relokasi</TableHead>
              <TableHead className="font-semibold text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRelocations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  {searchTerm ? 'Tidak ada data yang sesuai' : 'Belum ada riwayat relokasi'}
                </TableCell>
              </TableRow>
            ) : (
              filteredRelocations.map((relocation, index) => (
                <TableRow key={relocation.id} className="hover:bg-gray-50">
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">{relocation.namaAset}</TableCell>
                  <TableCell>{relocation.nomorAset}</TableCell>
                  <TableCell>{relocation.penggunaLama}</TableCell>
                  <TableCell className="flex items-center gap-1">
                    <ArrowRight className="h-3 w-3 text-gray-400" />
                    {relocation.penggunaBaru}
                  </TableCell>
                  <TableCell>{formatDate(relocation.tanggalRelokasi)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setViewingRelocation(relocation)}
                    >
                      Detail
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!viewingRelocation} onOpenChange={() => setViewingRelocation(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detail Relokasi</DialogTitle>
          </DialogHeader>
          {viewingRelocation && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Nama Aset</p>
                  <p className="font-medium">{viewingRelocation.namaAset}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nomor Aset</p>
                  <p className="font-medium">{viewingRelocation.nomorAset}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Pengguna Lama</p>
                  <p className="font-medium">{viewingRelocation.penggunaLama}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pengguna Baru</p>
                  <p className="font-medium">{viewingRelocation.penggunaBaru}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tanggal Relokasi</p>
                <p className="font-medium">
                  {formatDate(viewingRelocation.tanggalRelokasi)}
                </p>
              </div>
              {viewingRelocation.keterangan && (
                <div>
                  <p className="text-sm text-gray-500">Keterangan</p>
                  <p className="font-medium">{viewingRelocation.keterangan}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
