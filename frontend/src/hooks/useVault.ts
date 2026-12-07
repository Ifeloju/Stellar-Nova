import { useContext } from 'react';

import { WalletConnectionContext } from '../vault/WalletConnectionProvider';
import { WalletSigningContext } from '../vault/WalletSigningProvider';

import type { WalletContextValue } from '../vault/types';

export function useWallet(): WalletContextValue {
  const connection = useContext(WalletConnectionContext);
  const signing = useContext(WalletSigningContext);
  if (!connection || !signing) {
    throw new Error('useWallet must be used within WalletProvider.');
  }

  return { ...connection, ...signing };
}
