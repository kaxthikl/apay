import { Button } from '@/components/ui/button';
import { FileText, List, Plus } from 'lucide-react';

interface HeaderProps {
  currentView: 'workflow' | 'list';
  onNavigate: (view: 'workflow' | 'list') => void;
  onNewQuote: () => void;
}

export function Header({ currentView, onNavigate, onNewQuote }: HeaderProps) {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/apay-logo.dim_512x256.png" 
              alt="APAY" 
              className="h-10 w-auto"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">APAY</h1>
              <p className="text-xs text-muted-foreground">Motor Insurance Platform</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-2">
            <Button
              variant={currentView === 'workflow' ? 'default' : 'ghost'}
              onClick={() => onNavigate('workflow')}
              size="sm"
            >
              <FileText className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Quote Workflow</span>
              <span className="sm:hidden">Quote</span>
            </Button>
            <Button
              variant={currentView === 'list' ? 'default' : 'ghost'}
              onClick={() => onNavigate('list')}
              size="sm"
            >
              <List className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Quote List</span>
              <span className="sm:hidden">List</span>
            </Button>
            <Button
              variant="outline"
              onClick={onNewQuote}
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">New Quote</span>
              <span className="sm:hidden">New</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
