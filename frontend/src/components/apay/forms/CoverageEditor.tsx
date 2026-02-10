import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import type { Coverage } from '../../../backend';

interface CoverageEditorProps {
  coverages: Coverage[];
  onChange: (coverages: Coverage[]) => void;
}

export function CoverageEditor({ coverages, onChange }: CoverageEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addCoverage = () => {
    const newCoverage: Coverage = {
      coverageName: '',
      coverageID: BigInt(coverages.length),
      isMandatory: false,
      listValue: '',
      amount: BigInt(0),
    };
    onChange([...coverages, newCoverage]);
    setEditingIndex(coverages.length);
  };

  const updateCoverage = (index: number, field: keyof Coverage, value: any) => {
    const updated = [...coverages];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeCoverage = (index: number) => {
    onChange(coverages.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={addCoverage} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Coverage
        </Button>
      </div>

      {coverages.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No coverage items. Click "Add Coverage" to begin.
        </div>
      ) : (
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coverage Name</TableHead>
                <TableHead>Coverage ID</TableHead>
                <TableHead>Mandatory</TableHead>
                <TableHead>List Value</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coverages.map((coverage, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Input
                      value={coverage.coverageName}
                      onChange={(e) => updateCoverage(index, 'coverageName', e.target.value)}
                      placeholder="Coverage name"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={coverage.coverageID.toString()}
                      onChange={(e) => updateCoverage(index, 'coverageID', BigInt(e.target.value || 0))}
                      placeholder="ID"
                    />
                  </TableCell>
                  <TableCell>
                    <Checkbox
                      checked={coverage.isMandatory}
                      onCheckedChange={(checked) => updateCoverage(index, 'isMandatory', checked)}
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={coverage.listValue}
                      onChange={(e) => updateCoverage(index, 'listValue', e.target.value)}
                      placeholder="List value"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={coverage.amount.toString()}
                      onChange={(e) => updateCoverage(index, 'amount', BigInt(e.target.value || 0))}
                      placeholder="Amount"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeCoverage(index)}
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
