import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Quote } from '../backend';

export function useQuotesList() {
  const { actor, isFetching } = useActor();

  return useQuery<Quote[]>({
    queryKey: ['quotes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listQuotes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useQuotes(quoteId: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Quote | null>({
    queryKey: ['quote', quoteId?.toString()],
    queryFn: async () => {
      if (!actor || quoteId === null) return null;
      return actor.getQuoteById(quoteId);
    },
    enabled: !!actor && !isFetching && quoteId !== null,
  });
}
