import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Asset } from '@/types/asset';

interface EditUserAssetDialogProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (assetId: string, newUser: string) => void;
}

export function EditUserAssetDialog({
  asset,
  open,
  onOpenChange,
  onSubmit,
}: EditUserAssetDialogProps) {
  const [newUser, setNewUser] = useState('');

  useEffect(() => {
    if (asset) {
      setNewUser(asset.penggunaAset);
    }
  }, [asset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (asset && newUser.trim()) {
      onSubmit(asset.id, newUser.trim());
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Pengguna Aset</DialogTitle>
          <DialogDescription>
            Ubah pengguna aset tanpa membuat riwayat relokasi.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Nama Aset</Label>
            <Input value={asset?.namaAset || ''} disabled className="bg-gray-100" />
          </div>

          <div className="space-y-2">
            <Label>Nomor Aset</Label>
            <Input value={asset?.nomorAset || ''} disabled className="bg-gray-100" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="penggunaAset">
              Pengguna Aset <span className="text-red-500">*</span>
            </Label>
            <Input
              id="penggunaAset"
              placeholder="Masukkan nama pengguna"
              value={newUser}
              onChange={(e) => setNewUser(e.target.value)}
              required
            />
          </div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Simpan Perubahan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
