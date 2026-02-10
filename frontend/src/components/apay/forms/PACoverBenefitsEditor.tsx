import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import type { PACoverBenefit } from '../../../backend';

interface PACoverBenefitsEditorProps {
  paCoverBenefits: PACoverBenefit[];
  onChange: (paCoverBenefits: PACoverBenefit[]) => void;
}

export function PACoverBenefitsEditor({ paCoverBenefits, onChange }: PACoverBenefitsEditorProps) {
  const addPACoverBenefit = () => {
    const newBenefit: PACoverBenefit = {
      name: '',
      derivedVehicleIDV: BigInt(0),
      increasedIDV: BigInt(0),
      decreasedIDV: BigInt(0),
      coverageAmount: BigInt(0),
    };
    onChange([...paCoverBenefits, newBenefit]);
  };

  const updatePACoverBenefit = (index: number, field: keyof PACoverBenefit, value: any) => {
    const updated = [...paCoverBenefits];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removePACoverBenefit = (index: number) => {
    onChange(paCoverBenefits.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={addPACoverBenefit} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add PA Benefit
        </Button>
      </div>

      {paCoverBenefits.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No PA cover benefits. Click "Add PA Benefit" to begin.
        </div>
      ) : (
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Derived Vehicle IDV</TableHead>
                <TableHead>Increased IDV</TableHead>
                <TableHead>Decreased IDV</TableHead>
                <TableHead>Coverage Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paCoverBenefits.map((benefit, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Input
                      value={benefit.name}
                      onChange={(e) => updatePACoverBenefit(index, 'name', e.target.value)}
                      placeholder="Benefit name"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={benefit.derivedVehicleIDV.toString()}
                      onChange={(e) => updatePACoverBenefit(index, 'derivedVehicleIDV', BigInt(e.target.value || 0))}
                      placeholder="Derived IDV"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={benefit.increasedIDV.toString()}
                      onChange={(e) => updatePACoverBenefit(index, 'increasedIDV', BigInt(e.target.value || 0))}
                      placeholder="Increased IDV"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={benefit.decreasedIDV.toString()}
                      onChange={(e) => updatePACoverBenefit(index, 'decreasedIDV', BigInt(e.target.value || 0))}
                      placeholder="Decreased IDV"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={benefit.coverageAmount.toString()}
                      onChange={(e) => updatePACoverBenefit(index, 'coverageAmount', BigInt(e.target.value || 0))}
                      placeholder="Amount"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePACoverBenefit(index)}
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
