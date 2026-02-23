import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AssetFormData } from '@/types/asset';

interface AssetFormProps {
  initialData?: Partial<AssetFormData>;
  onSubmit: (data: AssetFormData) => void;
  onCancel?: () => void;
  submitLabel?: string;
  title?: string;
}

export function AssetForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = 'Simpan',
  title = 'Tambah Aset Baru',
}: AssetFormProps) {
  const [formData, setFormData] = useState<AssetFormData>({
    namaAset: '',
    tanggalMasuk: new Date().toISOString().split('T')[0],
    nomorAset: '',
    penggunaAset: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const handleChange = (field: keyof AssetFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.namaAset && formData.nomorAset && formData.penggunaAset) {
      onSubmit(formData);
      if (!initialData) {
        // Reset form only for new entries
        setFormData({
          namaAset: '',
          tanggalMasuk: new Date().toISOString().split('T')[0],
          nomorAset: '',
          penggunaAset: '',
        });
      }
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="namaAset">
                Nama Aset <span className="text-red-500">*</span>
              </Label>
              <Input
                id="namaAset"
                placeholder="Masukkan nama aset"
                value={formData.namaAset}
                onChange={(e) => handleChange('namaAset', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nomorAset">
                Nomor Aset <span className="text-red-500">*</span>
              </Label>
              <Input
                id="nomorAset"
                placeholder="Masukkan nomor aset"
                value={formData.nomorAset}
                onChange={(e) => handleChange('nomorAset', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tanggalMasuk">
                Tanggal Masuk <span className="text-red-500">*</span>
              </Label>
              <Input
                id="tanggalMasuk"
                type="date"
                value={formData.tanggalMasuk}
                onChange={(e) => handleChange('tanggalMasuk', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="penggunaAset">
                Pengguna Aset <span className="text-red-500">*</span>
              </Label>
              <Input
                id="penggunaAset"
                placeholder="Masukkan nama pengguna"
                value={formData.penggunaAset}
                onChange={(e) => handleChange('penggunaAset', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              {submitLabel}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Batal
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
