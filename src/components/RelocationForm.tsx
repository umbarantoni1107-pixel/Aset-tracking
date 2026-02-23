import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Asset, RelocationFormData } from '@/types/asset';

interface RelocationFormDialogProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: RelocationFormData) => void;
}

export function RelocationFormDialog({
  asset,
  open,
  onOpenChange,
  onSubmit,
}: RelocationFormDialogProps) {
  const [penggunaBaru, setPenggunaBaru] = useState('');
  const [tanggalRelokasi, setTanggalRelokasi] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [keterangan, setKeterangan] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (asset && penggunaBaru) {
      onSubmit({
        assetId: asset.id,
        namaAset: asset.namaAset,
        nomorAset: asset.nomorAset,
        penggunaLama: asset.penggunaAset,
        penggunaBaru,
        tanggalRelokasi,
        keterangan,
      });
      // Reset form
      setPenggunaBaru('');
      setTanggalRelokasi(new Date().toISOString().split('T')[0]);
      setKeterangan('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Relokasi Aset</DialogTitle>
          <DialogDescription>
            Pindahkan aset ke pengguna lain.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Nama Aset</Label>
            <Input value={asset?.namaAset || ''} disabled className="bg-gray-100" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nomor Aset</Label>
              <Input value={asset?.nomorAset || ''} disabled className="bg-gray-100" />
            </div>
            <div className="space-y-2">
              <Label>Pengguna Saat Ini</Label>
              <Input
                value={asset?.penggunaAset || ''}
                disabled
                className="bg-gray-100"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="penggunaBaru">
              Pengguna Baru <span className="text-red-500">*</span>
            </Label>
            <Input
              id="penggunaBaru"
              placeholder="Masukkan nama pengguna baru"
              value={penggunaBaru}
              onChange={(e) => setPenggunaBaru(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tanggalRelokasi">
              Tanggal Relokasi <span className="text-red-500">*</span>
            </Label>
            <Input
              id="tanggalRelokasi"
              type="date"
              value={tanggalRelokasi}
              onChange={(e) => setTanggalRelokasi(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="keterangan">Keterangan (Opsional)</Label>
            <Textarea
              id="keterangan"
              placeholder="Alasan relokasi, dll"
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              rows={2}
            />
          </div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Proses Relokasi
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
