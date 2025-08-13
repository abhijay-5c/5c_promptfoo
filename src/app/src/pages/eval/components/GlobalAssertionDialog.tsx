import React from 'react';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import type { SelectChangeEvent } from '@mui/material/Select';

/**
 * Minimal dialog to create a global assertion applied via config.defaultTest.assert.
 * Supports common types: equals, contains, regex, llm-rubric.
 */
export interface GlobalAssertionDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (assertion: any) => Promise<void> | void;
}

const ASSERTION_TYPES = [
  { value: 'equals', label: 'Equals' },
  { value: 'contains', label: 'Contains' },
  { value: 'regex', label: 'Regex' },
  { value: 'llm-rubric', label: 'LLM Rubric' },
] as const;

export default function GlobalAssertionDialog({ open, onClose, onSave }: GlobalAssertionDialogProps) {
  const [type, setType] = React.useState<string>('equals');
  const [value, setValue] = React.useState<string>('');
  const [rubric, setRubric] = React.useState<string>('');

  const handleTypeChange = (e: SelectChangeEvent<string>) => {
    const nextType = e.target.value as string;
    setType(nextType);
    // Reset fields when switching types for clarity
    if (nextType === 'llm-rubric') {
      setValue('');
    } else {
      setRubric('');
    }
  };

  const handleSave = async () => {
    let assertion: any;
    if (type === 'llm-rubric') {
      if (!rubric.trim()) {
        return; // Basic guard; could show validation but keeping minimal
      }
      // Store rubric under the standard `value` key so the engine receives it
      assertion = { type: 'llm-rubric', value: rubric.trim() };
    } else {
      if (!value.trim()) {
        return;
      }
      assertion = { type, value: value.trim() };
    }

    await onSave(assertion);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Global Assertion</DialogTitle>
      <DialogContent>
        <FormControl fullWidth margin="normal">
          <InputLabel id="global-assertion-type-label">Assertion Type</InputLabel>
          <Select
            labelId="global-assertion-type-label"
            label="Assertion Type"
            value={type}
            onChange={handleTypeChange}
            size="small"
          >
            {ASSERTION_TYPES.map((t) => (
              <MenuItem key={t.value} value={t.value}>
                {t.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {type !== 'llm-rubric' ? (
          <TextField
            fullWidth
            margin="normal"
            size="small"
            label={type === 'regex' ? 'Pattern' : 'Value'}
            placeholder={type === 'equals' ? '{{ expected }}' : type === 'contains' ? 'must include this' : '^pattern$'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        ) : (
          <TextField
            fullWidth
            margin="normal"
            size="small"
            label="Rubric"
            placeholder="The answer must cite at least one source and avoid sensitive PII."
            value={rubric}
            onChange={(e) => setRubric(e.target.value)}
            multiline
            minRows={2}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
} 