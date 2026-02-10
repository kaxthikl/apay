import { useState } from 'react';
import { Header } from './components/apay/Header';
import { QuoteWorkflowPage } from './pages/QuoteWorkflowPage';
import { QuoteListPage } from './pages/QuoteListPage';
import { Toaster } from '@/components/ui/sonner';

type View = 'workflow' | 'list';

function App() {
  const [currentView, setCurrentView] = useState<View>('workflow');
  const [selectedQuoteId, setSelectedQuoteId] = useState<bigint | null>(null);

  const handleViewQuote = (quoteId: bigint) => {
    setSelectedQuoteId(quoteId);
    setCurrentView('workflow');
  };

  const handleNewQuote = () => {
    setSelectedQuoteId(null);
    setCurrentView('workflow');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentView={currentView} 
        onNavigate={setCurrentView}
        onNewQuote={handleNewQuote}
      />
      <main className="container mx-auto px-4 py-8">
        {currentView === 'workflow' ? (
          <QuoteWorkflowPage 
            selectedQuoteId={selectedQuoteId}
            onQuoteCreated={() => setCurrentView('list')}
          />
        ) : (
          <QuoteListPage onViewQuote={handleViewQuote} />
        )}
      </main>
      <footer className="border-t mt-16 py-8 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} APAY. All rights reserved.</p>
          <p className="mt-2">
            Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'apay-insurance'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}

export default App;
