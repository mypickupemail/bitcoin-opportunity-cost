import { Calculator } from './components/Calculator';
import { Bitcoin } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-bitcoin-500/30 selection:text-bitcoin-100 pb-20">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-bitcoin-500/10 rounded-full blur-[128px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[128px] translate-y-1/2" />
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-12 md:pt-20">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-bitcoin-500/10 mb-4 ring-1 ring-bitcoin-500/20 animate-float">
            <Bitcoin className="w-8 h-8 text-bitcoin-500" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Bitcoin <span className="text-gradient">Opportunity Cost</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Every dollar you spend today is a fortune lost tomorrow.
            Visualize the true cost of your consumption against the hardest money ever created.
          </p>
        </div>

        {/* Main Content */}
        <Calculator />
      </div>
    </div>
  );
}

export default App;
