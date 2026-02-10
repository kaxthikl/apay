import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import type { PricingResponse } from '../../../backend';

interface PricingResponsesEditorProps {
  pricingResponses: PricingResponse[];
  onChange: (pricingResponses: PricingResponse[]) => void;
}

export function PricingResponsesEditor({ pricingResponses, onChange }: PricingResponsesEditorProps) {
  const addPricingResponse = () => {
    const newResponse: PricingResponse = {
      endorsementNo: '',
      quoteNo: '',
      requestTime: '',
      responseTime: '',
    };
    onChange([...pricingResponses, newResponse]);
  };

  const updatePricingResponse = (index: number, field: keyof PricingResponse, value: any) => {
    const updated = [...pricingResponses];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removePricingResponse = (index: number) => {
    onChange(pricingResponses.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={addPricingResponse} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Pricing Response
        </Button>
      </div>

      {pricingResponses.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No pricing responses. Click "Add Pricing Response" to begin.
        </div>
      ) : (
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Endorsement No</TableHead>
                <TableHead>Quote No</TableHead>
                <TableHead>Request Time</TableHead>
                <TableHead>Response Time</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricingResponses.map((response, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Input
                      value={response.endorsementNo}
                      onChange={(e) => updatePricingResponse(index, 'endorsementNo', e.target.value)}
                      placeholder="Endorsement number"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={response.quoteNo}
                      onChange={(e) => updatePricingResponse(index, 'quoteNo', e.target.value)}
                      placeholder="Quote number"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={response.requestTime}
                      onChange={(e) => updatePricingResponse(index, 'requestTime', e.target.value)}
                      placeholder="Request time"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={response.responseTime}
                      onChange={(e) => updatePricingResponse(index, 'responseTime', e.target.value)}
                      placeholder="Response time"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePricingResponse(index)}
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
