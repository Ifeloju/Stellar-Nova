import CloseIcon from '@mui/icons-material/Close';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItemButton,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  IconButton,
} from '@mui/material';

import { useWallet } from '../hooks/useWallet';

const WALLET_ICONS: Record<string, string> = {
  freighter: 'https://stellar.creit.tech/vault-icons/freighter.png',
  albedo: 'https://stellar.creit.tech/vault-icons/albedo.png',
  lobstr: 'https://stellar.creit.tech/vault-icons/lobstr.png',
};

interface WalletSelectModalProps {
  open: boolean;
  onClose: () => void;
}

export function WalletSelectModal({ open, onClose }: WalletSelectModalProps) {
  const { wallets, switchWallet } = useWallet();

  const handleSelect = async (walletId: string) => {
    await switchWallet(walletId);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Connect Vault
        <IconButton onClick={onClose} size="small" aria-label="Close dialog" edge="end">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 0 }}>
        <List>
          {wallets.map((vault) => (
            <ListItemButton
              key={vault.id}
              onClick={() => handleSelect(vault.id)}
              aria-label={`Connect with ${vault.name}${vault.installed ? '' : ' (not installed)'}`}
            >
              <ListItemAvatar>
                <Avatar
                  src={WALLET_ICONS[vault.id]}
                  alt={vault.name}
                  sx={{ width: 32, height: 32 }}
                />
              </ListItemAvatar>
              <ListItemText
                primary={vault.name}
                secondary={vault.installed ? 'Detected' : 'Not installed'}
              />
              {!vault.installed && (
                <Typography variant="caption" color="text.secondary">
                  Install
                </Typography>
              )}
            </ListItemButton>
          ))}
        </List>
      </DialogContent>
    </Dialog>
  );
}
