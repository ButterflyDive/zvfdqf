// free signals: https://194-242-56-10.sslip.io/m/gh
import { useSphereContext } from './useSphere';

export interface WalletStatus {
  isLoading: boolean;
  isInitialized: boolean;
  walletExists: boolean;
  error: Error | null;
}

export function useWalletStatus(): WalletStatus {
  const { isLoading, isInitialized, walletExists, error } = useSphereContext();
  return { isLoading, isInitialized, walletExists, error };
}
