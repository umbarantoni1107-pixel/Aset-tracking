import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import type { Asset, AssetDisposal, AssetRelocation } from '@/types/asset';

interface ExportExcelProps {
  assets: Asset[];
  disposals: AssetDisposal[];
  relocations?: AssetRelocation[];
}

export function ExportExcel({ assets, disposals, relocations = [] }: ExportExcelProps) {
  const exportToExcel = () => {
    // Prepare data for active assets
    const activeAssetsData = assets
      .filter(a => a.status === 'aktif')
      .map((asset, index) => ({
        'No': index + 1,
        'Nama Aset': asset.namaAset,
        'Nomor Aset': asset.nomorAset,
        'Tanggal Masuk': formatDate(asset.tanggalMasuk),
        'Pengguna Aset': asset.penggunaAset,
        'Status': 'Aktif',
      }));

    // Prepare data for disposed assets
    const disposedAssetsData = disposals.map((disposal, index) => ({
      'No': index + 1,
      'Nama Aset': disposal.namaAset,
      'Nomor Aset': disposal.nomorAset,
      'Tanggal Masuk': formatDate(assets.find(a => a.id === disposal.assetId)?.tanggalMasuk || ''),
      'Tanggal Pemusnahan': formatDate(disposal.tanggalPemusnahan),
      'Pengguna Aset': disposal.penggunaAset,
      'Alasan Pemusnahan': disposal.alasan,
      'Status': 'Dimusnahkan',
    }));

    // Prepare data for relocations
    const relocationsData = relocations.map((relocation, index) => ({
      'No': index + 1,
      'Nama Aset': relocation.namaAset,
      'Nomor Aset': relocation.nomorAset,
      'Pengguna Lama': relocation.penggunaLama,
      'Pengguna Baru': relocation.penggunaBaru,
      'Tanggal Relokasi': formatDate(relocation.tanggalRelokasi),
      'Keterangan': relocation.keterangan || '-',
    }));

    // Create workbook
    const wb = XLSX.utils.book_new();

    // Add active assets sheet
    if (activeAssetsData.length > 0) {
      const ws1 = XLSX.utils.json_to_sheet(activeAssetsData);
      ws1['!cols'] = [
        { wch: 5 },
        { wch: 30 },
        { wch: 20 },
        { wch: 18 },
        { wch: 25 },
        { wch: 10 },
      ];
      XLSX.utils.book_append_sheet(wb, ws1, 'Aset Aktif');
    }

    // Add disposed assets sheet
    if (disposedAssetsData.length > 0) {
      const ws2 = XLSX.utils.json_to_sheet(disposedAssetsData);
      ws2['!cols'] = [
        { wch: 5 },
        { wch: 30 },
        { wch: 20 },
        { wch: 18 },
        { wch: 18 },
        { wch: 25 },
        { wch: 40 },
        { wch: 12 },
      ];
      XLSX.utils.book_append_sheet(wb, ws2, 'Aset Dimusnahkan');
    }

    // Add relocations sheet
    if (relocationsData.length > 0) {
      const ws3 = XLSX.utils.json_to_sheet(relocationsData);
      ws3['!cols'] = [
        { wch: 5 },
        { wch: 30 },
        { wch: 20 },
        { wch: 25 },
        { wch: 25 },
        { wch: 18 },
        { wch: 30 },
      ];
      XLSX.utils.book_append_sheet(wb, ws3, 'Riwayat Relokasi');
    }

    // Generate filename with current date
    const dateStr = new Date().toISOString().split('T')[0];
    const fileName = `Monitoring_Aset_${dateStr}.xlsx`;

    // Save file
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/octet-stream' });
    saveAs(blob, fileName);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const hasData = assets.length > 0 || disposals.length > 0 || relocations.length > 0;

  return (
    <Button
      onClick={exportToExcel}
      disabled={!hasData}
      variant="outline"
      className="flex items-center gap-2"
    >
      <Download className="h-4 w-4" />
      Export Excel
    </Button>
  );
}
