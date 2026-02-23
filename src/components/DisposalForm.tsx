import { useState, useEffect } from 'react';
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
import type { Asset, DisposalFormData } from '@/types/asset';

interface DisposalFormDialogProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: DisposalFormData) => void;
}

export function DisposalFormDialog({
  asset,
  open,
  onOpenChange,
  onSubmit,
}: DisposalFormDialogProps) {
  const [formData, setFormData] = useState<DisposalFormData>({
    assetId: '',
    namaAset: '',
    tanggalPemusnahan: new Date().toISOString().split('T')[0],
    nomorAset: '',
    penggunaAset: '',
    alasan: '',
  });

  useEffect(() => {
    if (asset) {
      setFormData({
        assetId: asset.id,
        namaAset: asset.namaAset,
        tanggalPemusnahan: new Date().toISOString().split('T')[0],
        nomorAset: asset.nomorAset,
        penggunaAset: asset.penggunaAset,
        alasan: '',
      });
    }
  }, [asset]);

  const handleChange = (field: keyof DisposalFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.alasan) {
      onSubmit(formData);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Pemusnahan Aset</DialogTitle>
          <DialogDescription>
            Formulir pemusnahan aset yang rusak atau mengalami pembaruan.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="namaAset">Nama Aset</Label>
            <Input
              id="namaAset"
              value={formData.namaAset}
              disabled
              className="bg-gray-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nomorAset">Nomor Aset</Label>
              <Input
                id="nomorAset"
                value={formData.nomorAset}
                disabled
                className="bg-gray-100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="penggunaAset">Pengguna Aset</Label>
              <Input
                id="penggunaAset"
                value={formData.penggunaAset}
                disabled
                className="bg-gray-100"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tanggalPemusnahan">
              Tanggal Pemusnahan <span className="text-red-500">*</span>
            </Label>
            <Input
              id="tanggalPemusnahan"
              type="date"
              value={formData.tanggalPemusnahan}
              onChange={(e) => handleChange('tanggalPemusnahan', e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="alasan">
              Alasan Pemusnahan <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="alasan"
              placeholder="Contoh: Rusak parah, Upgrade perangkat, dll"
              value={formData.alasan}
              onChange={(e) => handleChange('alasan', e.target.value)}
              required
              rows={3}
            />
          </div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" variant="destructive">
              Proses Pemusnahan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
