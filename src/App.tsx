import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Covenants } from './pages/Covenants';
import { ESGMonitor } from './pages/ESGMonitor';
import { Alerts } from './pages/Alerts';
import { Documents } from './pages/Documents';
import { MarketIntelligence } from './pages/MarketIntelligence';
import { LoanDetail } from './pages/LoanDetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="covenants" element={<Covenants />} />
        <Route path="esg" element={<ESGMonitor />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="documents" element={<Documents />} />
        <Route path="market" element={<MarketIntelligence />} />
        <Route path="loan/:id" element={<LoanDetail />} />
      </Route>
    </Routes>
  );
}

export default App;

