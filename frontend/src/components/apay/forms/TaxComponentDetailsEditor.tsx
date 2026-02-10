import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import type { TaxComponentDetail } from '../../../backend';

interface TaxComponentDetailsEditorProps {
  taxComponents: TaxComponentDetail[];
  onChange: (taxComponents: TaxComponentDetail[]) => void;
}

export function TaxComponentDetailsEditor({ taxComponents, onChange }: TaxComponentDetailsEditorProps) {
  const addTaxComponent = () => {
    const newTax: TaxComponentDetail = {
      taxName: '',
      rate: 0,
      amount: BigInt(0),
      twoYearRate: 0,
      threeYearRate: 0,
    };
    onChange([...taxComponents, newTax]);
  };

  const updateTaxComponent = (index: number, field: keyof TaxComponentDetail, value: any) => {
    const updated = [...taxComponents];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeTaxComponent = (index: number) => {
    onChange(taxComponents.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={addTaxComponent} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Tax Component
        </Button>
      </div>

      {taxComponents.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No tax components. Click "Add Tax Component" to begin.
        </div>
      ) : (
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tax Name</TableHead>
                <TableHead>Rate (%)</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>2-Year Rate (%)</TableHead>
                <TableHead>3-Year Rate (%)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taxComponents.map((tax, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Input
                      value={tax.taxName}
                      onChange={(e) => updateTaxComponent(index, 'taxName', e.target.value)}
                      placeholder="Tax name"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.01"
                      value={tax.rate}
                      onChange={(e) => updateTaxComponent(index, 'rate', parseFloat(e.target.value || '0'))}
                      placeholder="Rate"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={tax.amount.toString()}
                      onChange={(e) => updateTaxComponent(index, 'amount', BigInt(e.target.value || 0))}
                      placeholder="Amount"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.01"
                      value={tax.twoYearRate}
                      onChange={(e) => updateTaxComponent(index, 'twoYearRate', parseFloat(e.target.value || '0'))}
                      placeholder="2-year rate"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.01"
                      value={tax.threeYearRate}
                      onChange={(e) => updateTaxComponent(index, 'threeYearRate', parseFloat(e.target.value || '0'))}
                      placeholder="3-year rate"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeTaxComponent(index)}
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
