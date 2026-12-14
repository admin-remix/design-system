'use client';

import { useEffect, useState } from 'react';
import { XIcon } from '../../lib/icons';
import { Button, IconButton } from '../button';
import { Input } from '../input';
import { SimpleSelect } from '../select';
import type { CustomValuesMap, UploadedFileRecord } from './types';

interface RowState {
  id: string;
  key: string;
  mode: 'text' | 'choosefile';
  value: string;
}

function mapToRows(map: CustomValuesMap | undefined): RowState[] {
  if (!map || typeof map !== 'object') return [];
  return Object.entries(map).map(([key, val], idx) => {
    if (val && typeof val === 'object' && 'file' in val) {
      return {
        id: `row-${idx}-${key}`,
        key,
        mode: 'choosefile',
        value: val.file || '',
      };
    }
    return {
      id: `row-${idx}-${key}`,
      key,
      mode: 'text',
      value: typeof val === 'string' ? val : '',
    };
  });
}

function rowsToMap(rows: RowState[]): CustomValuesMap {
  const result: CustomValuesMap = {};
  for (const row of rows) {
    const cleanKey = row.key.trim();
    if (!cleanKey) continue;
    result[cleanKey] = row.mode === 'choosefile' ? { file: row.value } : row.value;
  }
  return result;
}

export interface CustomValuesFieldProps {
  value: CustomValuesMap;
  onChange: (next: CustomValuesMap) => void;
  documentsEnabled?: boolean;
  canReadUploads?: boolean;
  canCreateUploads?: boolean;
  availableFiles?: UploadedFileRecord[];
  disabled?: boolean;
}

export function CustomValuesField({
  value,
  onChange,
  documentsEnabled = false,
  canReadUploads = false,
  canCreateUploads = false,
  availableFiles = [],
  disabled = false,
}: CustomValuesFieldProps) {
  const [rows, setRows] = useState<RowState[]>(() => mapToRows(value));

  useEffect(() => {
    const currentSerialized = JSON.stringify(rowsToMap(rows));
    const incomingSerialized = JSON.stringify(value || {});
    if (currentSerialized !== incomingSerialized) {
      setRows(mapToRows(value));
    }
    // Sync external resets (e.g. Clear button) without looping on keystrokes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const allowFileChoose = documentsEnabled && canReadUploads;
  const allowFileUpload = documentsEnabled && canCreateUploads;
  const showModePicker = allowFileChoose || allowFileUpload;

  const updateRows = (nextRows: RowState[]) => {
    setRows(nextRows);
    onChange(rowsToMap(nextRows));
  };

  const addRow = () => {
    updateRows([
      ...rows,
      {
        id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        key: '',
        mode: 'text',
        value: '',
      },
    ]);
  };

  return (
    <div data-slot="custom-values-field" className="ar-r-keyval">
      {rows.length === 0 ? (
        <p className="ar-r-keyval__empty">No custom values added yet.</p>
      ) : (
        <div className="ar-r-keyval__rows">
          {rows.map((row, idx) => (
            <div
              key={row.id}
              className="ar-r-keyval__row"
              data-has-mode={showModePicker ? '' : undefined}
            >
              <Input
                placeholder="Field name"
                aria-label={`Custom field name ${idx + 1}`}
                value={row.key}
                disabled={disabled}
                onValueChange={(nextKey) => {
                  const next = [...rows];
                  next[idx] = { ...row, key: nextKey };
                  updateRows(next);
                }}
              />

              {showModePicker ? (
                <SimpleSelect
                  aria-label={`Custom field type ${idx + 1}`}
                  value={row.mode}
                  disabled={disabled}
                  options={[
                    { value: 'text', label: 'Text' },
                    ...(allowFileChoose ? [{ value: 'choosefile', label: 'Document' }] : []),
                  ]}
                  onValueChange={(nextMode) => {
                    const next = [...rows];
                    next[idx] = {
                      ...row,
                      mode: nextMode === 'choosefile' ? 'choosefile' : 'text',
                      value: '',
                    };
                    updateRows(next);
                  }}
                />
              ) : null}

              {row.mode === 'choosefile' && allowFileChoose ? (
                <SimpleSelect
                  aria-label={`Custom field document ${idx + 1}`}
                  value={row.value}
                  disabled={disabled}
                  placeholder="Select document…"
                  options={availableFiles.map((file) => ({ value: file.name, label: file.name }))}
                  onValueChange={(nextFile) => {
                    const next = [...rows];
                    next[idx] = { ...row, value: nextFile };
                    updateRows(next);
                  }}
                />
              ) : (
                <Input
                  placeholder="Value"
                  aria-label={`Custom field value ${idx + 1}`}
                  value={row.value}
                  disabled={disabled}
                  onValueChange={(nextVal) => {
                    const next = [...rows];
                    next[idx] = { ...row, value: nextVal };
                    updateRows(next);
                  }}
                />
              )}

              <IconButton
                type="button"
                variant="ghost"
                size="sm"
                disabled={disabled}
                aria-label={`Remove custom field ${idx + 1}`}
                className="ar-r-keyval__remove"
                onClick={() => updateRows(rows.filter((r) => r.id !== row.id))}
                icon={<XIcon width={15} height={15} />}
              />
            </div>
          ))}
        </div>
      )}

      <div>
        <Button type="button" size="sm" variant="secondary" disabled={disabled} onClick={addRow}>
          + Add Custom Value
        </Button>
      </div>
    </div>
  );
}
