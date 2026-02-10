import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CoverageEditor } from '../components/apay/forms/CoverageEditor';
import { AddonCoversEditor } from '../components/apay/forms/AddonCoversEditor';
import { PACoverBenefitsEditor } from '../components/apay/forms/PACoverBenefitsEditor';
import { MotorPolicyEditor } from '../components/apay/forms/MotorPolicyEditor';
import { TaxComponentDetailsEditor } from '../components/apay/forms/TaxComponentDetailsEditor';
import { PricingResponsesEditor } from '../components/apay/forms/PricingResponsesEditor';
import { useSaveQuote } from '../hooks/useSaveQuote';
import { useQuotes } from '../hooks/useQuotes';
import { toast } from 'sonner';
import type { Coverage, AddonCover, PACoverBenefit, TaxComponentDetail, MotorPolicy, PricingResponse } from '../backend';
import { Loader2 } from 'lucide-react';

interface QuoteWorkflowPageProps {
  selectedQuoteId: bigint | null;
  onQuoteCreated: () => void;
}

const getInitialMotorPolicy = (): MotorPolicy => ({
  policyType: '',
  endorsementDetails: '',
  premiumAmount: BigInt(0),
  totalPremium: BigInt(0),
  tax1_1: BigInt(0),
  tax1_2: BigInt(0),
  idvMin: BigInt(0),
  idvMax: BigInt(0),
  odPremiumMin: BigInt(0),
  odPremiumMax: BigInt(0),
  paPremiumMin: BigInt(0),
  paPremiumMax: BigInt(0),
  serviceBonus: BigInt(0),
  servicePremium: BigInt(0),
  traceID: '',
  serviceRequestID: '',
});

export function QuoteWorkflowPage({ selectedQuoteId, onQuoteCreated }: QuoteWorkflowPageProps) {
  const [quoteNo, setQuoteNo] = useState('');
  const [coverageDetails, setCoverageDetails] = useState<Coverage[]>([]);
  const [addonCovers, setAddonCovers] = useState<AddonCover[]>([]);
  const [paCoverBenefits, setPaCoverBenefits] = useState<PACoverBenefit[]>([]);
  const [taxComponentDetails, setTaxComponentDetails] = useState<TaxComponentDetail[]>([]);
  const [motorPolicy, setMotorPolicy] = useState<MotorPolicy>(getInitialMotorPolicy());
  const [pricingResponses, setPricingResponses] = useState<PricingResponse[]>([]);

  const { data: selectedQuote, isLoading: isLoadingQuote } = useQuotes(selectedQuoteId);
  const saveQuoteMutation = useSaveQuote();

  // Reset form when selectedQuoteId becomes null (new quote)
  useEffect(() => {
    if (selectedQuoteId === null) {
      setQuoteNo('');
      setCoverageDetails([]);
      setAddonCovers([]);
      setPaCoverBenefits([]);
      setTaxComponentDetails([]);
      setMotorPolicy(getInitialMotorPolicy());
      setPricingResponses([]);
    }
  }, [selectedQuoteId]);

  // Load existing quote data
  useEffect(() => {
    if (selectedQuote) {
      setQuoteNo(selectedQuote.quoteNo);
      setCoverageDetails(selectedQuote.coverageDetails);
      setAddonCovers(selectedQuote.addonCovers);
      setPaCoverBenefits(selectedQuote.paCoverBenefits);
      setTaxComponentDetails(selectedQuote.taxComponentDetails);
      setMotorPolicy(selectedQuote.motorPolicy);
      setPricingResponses(selectedQuote.pricingResponses);
    }
  }, [selectedQuote]);

  const handleSaveQuote = async () => {
    if (!quoteNo.trim()) {
      toast.error('Please enter a quote number');
      return;
    }

    try {
      await saveQuoteMutation.mutateAsync({
        quoteNo,
        coverageDetails,
        addonCovers,
        paCoverBenefits,
        taxComponentDetails,
        motorPolicy,
        pricingResponses,
      });
      toast.success('Quote saved successfully!');
      onQuoteCreated();
    } catch (error) {
      toast.error('Failed to save quote');
      console.error(error);
    }
  };

  if (isLoadingQuote) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
        <img
          src="/assets/generated/apay-hero.dim_1600x600.png"
          alt="APAY Insurance"
          className="w-full h-48 object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-2">Motor Insurance Quote</h1>
            <p className="text-lg text-muted-foreground">Complete your policy details below</p>
          </div>
        </div>
      </div>

      {/* Quote Number Input */}
      <Card>
        <CardHeader>
          <CardTitle>Quote Information</CardTitle>
          <CardDescription>Enter the quote number to begin</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="quoteNo">Quote Number</Label>
              <Input
                id="quoteNo"
                value={quoteNo}
                onChange={(e) => setQuoteNo(e.target.value)}
                placeholder="Enter quote number"
                className="mt-1.5"
              />
            </div>
            <Button 
              onClick={handleSaveQuote} 
              disabled={saveQuoteMutation.isPending}
              size="lg"
            >
              {saveQuoteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Quote'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs defaultValue="coverage" className="w-full">
        <TabsList className="grid w-full grid-cols-6 h-auto">
          <TabsTrigger value="coverage" className="text-xs sm:text-sm">Coverage</TabsTrigger>
          <TabsTrigger value="addons" className="text-xs sm:text-sm">Add-ons</TabsTrigger>
          <TabsTrigger value="pa" className="text-xs sm:text-sm">PA Benefits</TabsTrigger>
          <TabsTrigger value="policy" className="text-xs sm:text-sm">Motor Policy</TabsTrigger>
          <TabsTrigger value="tax" className="text-xs sm:text-sm">Tax Details</TabsTrigger>
          <TabsTrigger value="pricing" className="text-xs sm:text-sm">Pricing</TabsTrigger>
        </TabsList>

        <TabsContent value="coverage" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Coverage Details</CardTitle>
              <CardDescription>
                Manage coverage items including mandatory flags, list values, and amounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CoverageEditor 
                coverages={coverageDetails} 
                onChange={setCoverageDetails} 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="addons" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Add-on Covers</CardTitle>
              <CardDescription>
                Configure additional coverage options with rates and types
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AddonCoversEditor 
                addonCovers={addonCovers} 
                onChange={setAddonCovers} 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pa" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>PA Cover Benefits</CardTitle>
              <CardDescription>
                Personal Accident cover benefits with IDV adjustments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PACoverBenefitsEditor 
                paCoverBenefits={paCoverBenefits} 
                onChange={setPaCoverBenefits} 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="policy" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Motor Policy Details</CardTitle>
              <CardDescription>
                Complete premium breakdown, IDV ranges, and policy metadata
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MotorPolicyEditor 
                motorPolicy={motorPolicy} 
                onChange={setMotorPolicy} 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tax" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Tax Component Details</CardTitle>
              <CardDescription>
                Tax rates and amounts including multi-year variants
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TaxComponentDetailsEditor 
                taxComponents={taxComponentDetails} 
                onChange={setTaxComponentDetails} 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pricing" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Pricing Response Metadata</CardTitle>
              <CardDescription>
                Endorsement numbers, quote numbers, and timestamps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PricingResponsesEditor 
                pricingResponses={pricingResponses} 
                onChange={setPricingResponses} 
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
