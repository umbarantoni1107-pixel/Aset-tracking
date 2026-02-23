export interface Asset {
  id: string;
  namaAset: string;
  tanggalMasuk: string;
  nomorAset: string;
  penggunaAset: string;
  status: 'aktif' | 'dimusnahkan';
  createdAt: string;
  updatedAt?: string;
}

export interface AssetDisposal {
  id: string;
  assetId: string;
  namaAset: string;
  tanggalPemusnahan: string;
  nomorAset: string;
  penggunaAset: string;
  alasan: string;
  createdAt: string;
}

export interface AssetRelocation {
  id: string;
  assetId: string;
  namaAset: string;
  nomorAset: string;
  penggunaLama: string;
  penggunaBaru: string;
  tanggalRelokasi: string;
  keterangan?: string;
  createdAt: string;
}

export interface AssetFormData {
  namaAset: string;
  tanggalMasuk: string;
  nomorAset: string;
  penggunaAset: string;
}

export interface DisposalFormData {
  assetId: string;
  namaAset: string;
  tanggalPemusnahan: string;
  nomorAset: string;
  penggunaAset: string;
  alasan: string;
}

export interface RelocationFormData {
  assetId: string;
  namaAset: string;
  nomorAset: string;
  penggunaLama: string;
  penggunaBaru: string;
  tanggalRelokasi: string;
  keterangan?: string;
}

// User types
export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  username: string;
  nama: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface UserFormData {
  username: string;
  nama: string;
  email: string;
  password?: string;
  role: UserRole;
  isActive: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginSession {
  user: User;
  loginAt: string;
}
