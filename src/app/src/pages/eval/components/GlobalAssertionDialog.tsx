import React from 'react';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import type { Assertion } from '@promptfoo/types';
import AssertsForm from '../../eval-creator/components/AssertsForm';

/**
 * Global assertion dialog that supports adding multiple assertions (same as per-row AssertsForm).
 */
export interface GlobalAssertionDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (assertions: Assertion[]) => Promise<void> | void;
}

export default function GlobalAssertionDialog({ open, onClose, onSave }: GlobalAssertionDialogProps) {
  const [asserts, setAsserts] = React.useState<Assertion[]>([]);

  const handleSave = async () => {
    await onSave(asserts);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Add Global Assertions</DialogTitle>
      <DialogContent>
        <Stack direction="column" spacing={2}>
          <AssertsForm onAdd={setAsserts} initialValues={asserts} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
} 