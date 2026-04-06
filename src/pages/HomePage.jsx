// HomePage.jsx
import { useEffect } from 'react';
import { useCountry } from '../CountryContext';
import CountryCard from '../components/CountryCard';
import SearchControls from '../components/SearchControls';

export default function HomePage() {
  const { state, dispatch } = useCountry();

  useEffect(() => {
    const fetchCountries = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3');
        if (!response.ok) throw new Error('Failed to fetch countries');
        const data = await response.json();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (error) {
        dispatch({ type: 'FETCH_ERROR', payload: error.message });
      }
    };

    fetchCountries();
  }, [dispatch]);

  useEffect(() => {
    if (state.countries.length > 0) {
      dispatch({ type: 'APPLY_FILTERS' }); 
    }
  }, [state.searchTerm, state.regionFilter, state.countries, dispatch]);

  if (state.isLoading) return <div className="loading">Loading countries...</div>;
  if (state.error) return <div className="error">Error: {state.error}</div>;

  return (
    <div className="home-page">
      <SearchControls />
      <div className="countries-grid">
        {state.filteredCountries.map(country => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}