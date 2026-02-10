import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Coverage, AddonCover, PACoverBenefit, TaxComponentDetail, MotorPolicy, PricingResponse } from '../backend';

interface SaveQuoteParams {
  quoteNo: string;
  coverageDetails: Coverage[];
  addonCovers: AddonCover[];
  paCoverBenefits: PACoverBenefit[];
  taxComponentDetails: TaxComponentDetail[];
  motorPolicy: MotorPolicy;
  pricingResponses: PricingResponse[];
}

export function useSaveQuote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: SaveQuoteParams) => {
      if (!actor) throw new Error('Actor not initialized');
      
      return actor.createQuote(
        params.quoteNo,
        params.coverageDetails,
        params.addonCovers,
        params.paCoverBenefits,
        params.taxComponentDetails,
        params.motorPolicy,
        params.pricingResponses
      );
    },
    onSuccess: (quoteId) => {
      // Invalidate the quotes list to show the new quote
      queryClient.invalidateQueries({ queryKey: ['quotes'] });
      
      // Invalidate the specific quote query if it exists
      queryClient.invalidateQueries({ queryKey: ['quote', quoteId.toString()] });
    },
  });
}
