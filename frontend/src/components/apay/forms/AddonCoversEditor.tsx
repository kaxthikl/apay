import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import type { AddonCover } from '../../../backend';

interface AddonCoversEditorProps {
  addonCovers: AddonCover[];
  onChange: (addonCovers: AddonCover[]) => void;
}

export function AddonCoversEditor({ addonCovers, onChange }: AddonCoversEditorProps) {
  const addAddonCover = () => {
    const newAddon: AddonCover = {
      coverageName: '',
      coverageID: BigInt(addonCovers.length),
      typeofCover: '',
      rate: 0,
    };
    onChange([...addonCovers, newAddon]);
  };

  const updateAddonCover = (index: number, field: keyof AddonCover, value: any) => {
    const updated = [...addonCovers];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeAddonCover = (index: number) => {
    onChange(addonCovers.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={addAddonCover} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Add-on Cover
        </Button>
      </div>

      {addonCovers.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No add-on covers. Click "Add Add-on Cover" to begin.
        </div>
      ) : (
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coverage Name</TableHead>
                <TableHead>Coverage ID</TableHead>
                <TableHead>Type of Cover</TableHead>
                <TableHead>Rate (%)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {addonCovers.map((addon, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Input
                      value={addon.coverageName}
                      onChange={(e) => updateAddonCover(index, 'coverageName', e.target.value)}
                      placeholder="Coverage name"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={addon.coverageID.toString()}
                      onChange={(e) => updateAddonCover(index, 'coverageID', BigInt(e.target.value || 0))}
                      placeholder="ID"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={addon.typeofCover}
                      onChange={(e) => updateAddonCover(index, 'typeofCover', e.target.value)}
                      placeholder="Type"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.01"
                      value={addon.rate}
                      onChange={(e) => updateAddonCover(index, 'rate', parseFloat(e.target.value || '0'))}
                      placeholder="Rate"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAddonCover(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
