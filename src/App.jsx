// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CountryProvider } from './CountryContext';
import HomePage from './pages/HomePage';
import CountryDetail from './pages/CountryDetail';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <CountryProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/country/:countryCode" element={<CountryDetail />} />
          </Routes>
        </Layout>
      </Router>
    </CountryProvider>
  );
}

export default App;