// SearchControls.jsx
import { useCountry } from '../CountryContext';

export default function SearchControls() {
  const { state, dispatch } = useCountry();

  return (
    <div className="controls">
      <input
        type="text"
        placeholder="Search for a country..."
        value={state.searchTerm}
        onChange={(e) => dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })}
        className="search-input"
      />
      <select
        value={state.regionFilter}
        onChange={(e) => dispatch({ type: 'SET_REGION_FILTER', payload: e.target.value })}
        className="region-filter"
      >
        <option value="All">Filter by Region</option>
        {['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'].map(region => (
          <option key={region} value={region}>{region}</option>
        ))}
      </select>
    </div>
  );
}