import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useQuotesList } from '../hooks/useQuotes';
import { Loader2, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface QuoteListPageProps {
  onViewQuote: (quoteId: bigint) => void;
}

export function QuoteListPage({ onViewQuote }: QuoteListPageProps) {
  const { data: quotes, isLoading } = useQuotesList();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Saved Quotes</CardTitle>
          <CardDescription>
            View and manage all your insurance quotes
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!quotes || quotes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No quotes found</p>
              <p className="text-sm text-muted-foreground">Create your first quote to get started</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Quote No</TableHead>
                    <TableHead>Trace ID</TableHead>
                    <TableHead>Service Request ID</TableHead>
                    <TableHead>Policy Type</TableHead>
                    <TableHead>Total Premium</TableHead>
                    <TableHead>Coverages</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quotes.map((quote) => (
                    <TableRow key={quote.id.toString()}>
                      <TableCell className="font-medium">{quote.quoteNo}</TableCell>
                      <TableCell>
                        {quote.motorPolicy.traceID ? (
                          <Badge variant="outline">{quote.motorPolicy.traceID}</Badge>
                        ) : (
                          <span className="text-muted-foreground text-sm">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {quote.motorPolicy.serviceRequestID || (
                          <span className="text-muted-foreground text-sm">—</span>
                        )}
                      </TableCell>
                      <TableCell>{quote.motorPolicy.policyType || '—'}</TableCell>
                      <TableCell className="font-semibold">
                        ₹{quote.motorPolicy.totalPremium.toString()}
                      </TableCell>
                      <TableCell>
                        <Badge>{quote.coverageDetails.length}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onViewQuote(quote.id)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
