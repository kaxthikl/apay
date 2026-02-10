import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { MotorPolicy } from '../../../backend';

interface MotorPolicyEditorProps {
  motorPolicy: MotorPolicy;
  onChange: (motorPolicy: MotorPolicy) => void;
}

export function MotorPolicyEditor({ motorPolicy, onChange }: MotorPolicyEditorProps) {
  const updateField = (field: keyof MotorPolicy, value: any) => {
    onChange({ ...motorPolicy, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Basic Policy Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Basic Policy Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="policyType">Policy Type</Label>
            <Input
              id="policyType"
              value={motorPolicy.policyType}
              onChange={(e) => updateField('policyType', e.target.value)}
              placeholder="e.g., Comprehensive"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="endorsementDetails">Endorsement Details</Label>
            <Input
              id="endorsementDetails"
              value={motorPolicy.endorsementDetails}
              onChange={(e) => updateField('endorsementDetails', e.target.value)}
              placeholder="Endorsement details"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="traceID">Trace ID</Label>
            <Input
              id="traceID"
              value={motorPolicy.traceID}
              onChange={(e) => updateField('traceID', e.target.value)}
              placeholder="Trace ID"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="serviceRequestID">Service Request ID</Label>
            <Input
              id="serviceRequestID"
              value={motorPolicy.serviceRequestID}
              onChange={(e) => updateField('serviceRequestID', e.target.value)}
              placeholder="Service Request ID"
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* Premium Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Premium Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="premiumAmount">Premium Amount</Label>
            <Input
              id="premiumAmount"
              type="number"
              value={motorPolicy.premiumAmount.toString()}
              onChange={(e) => updateField('premiumAmount', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="totalPremium">Total Premium</Label>
            <Input
              id="totalPremium"
              type="number"
              value={motorPolicy.totalPremium.toString()}
              onChange={(e) => updateField('totalPremium', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="serviceBonus">Service Bonus</Label>
            <Input
              id="serviceBonus"
              type="number"
              value={motorPolicy.serviceBonus.toString()}
              onChange={(e) => updateField('serviceBonus', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="servicePremium">Service Premium</Label>
            <Input
              id="servicePremium"
              type="number"
              value={motorPolicy.servicePremium.toString()}
              onChange={(e) => updateField('servicePremium', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tax Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tax Components</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="tax1_1">Tax 1.1</Label>
            <Input
              id="tax1_1"
              type="number"
              value={motorPolicy.tax1_1.toString()}
              onChange={(e) => updateField('tax1_1', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="tax1_2">Tax 1.2</Label>
            <Input
              id="tax1_2"
              type="number"
              value={motorPolicy.tax1_2.toString()}
              onChange={(e) => updateField('tax1_2', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* IDV Ranges */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">IDV (Insured Declared Value) Ranges</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="idvMin">IDV Minimum</Label>
            <Input
              id="idvMin"
              type="number"
              value={motorPolicy.idvMin.toString()}
              onChange={(e) => updateField('idvMin', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="idvMax">IDV Maximum</Label>
            <Input
              id="idvMax"
              type="number"
              value={motorPolicy.idvMax.toString()}
              onChange={(e) => updateField('idvMax', BigInt(e.target.value || 0))}
              placeholder="0"
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* Premium Ranges */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Premium Ranges</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="odPremiumMin">OD Premium Minimum</Label>
              <Input
                id="odPremiumMin"
                type="number"
                value={motorPolicy.odPremiumMin.toString()}
                onChange={(e) => updateField('odPremiumMin', BigInt(e.target.value || 0))}
                placeholder="0"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="odPremiumMax">OD Premium Maximum</Label>
              <Input
                id="odPremiumMax"
                type="number"
                value={motorPolicy.odPremiumMax.toString()}
                onChange={(e) => updateField('odPremiumMax', BigInt(e.target.value || 0))}
                placeholder="0"
                className="mt-1.5"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="paPremiumMin">PA Premium Minimum</Label>
              <Input
                id="paPremiumMin"
                type="number"
                value={motorPolicy.paPremiumMin.toString()}
                onChange={(e) => updateField('paPremiumMin', BigInt(e.target.value || 0))}
                placeholder="0"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="paPremiumMax">PA Premium Maximum</Label>
              <Input
                id="paPremiumMax"
                type="number"
                value={motorPolicy.paPremiumMax.toString()}
                onChange={(e) => updateField('paPremiumMax', BigInt(e.target.value || 0))}
                placeholder="0"
                className="mt-1.5"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
