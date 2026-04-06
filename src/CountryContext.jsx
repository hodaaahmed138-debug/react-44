// CountryContext.jsx
import { createContext, useContext, useReducer } from 'react';

const CountryContext = createContext();

const initialState = {
  countries: [],
  filteredCountries: [],
  searchTerm: '',
  regionFilter: 'All',
  isLoading: true,
  error: null,
  darkMode: false
};

function countryReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START': 
      return { ...state, isLoading: true, error: null };
    
    case 'FETCH_SUCCESS': 
      return {
        ...state,
        isLoading: false,
        countries: action.payload,
        filteredCountries: action.payload
      };
    
    case 'FETCH_ERROR': 
      return { ...state, isLoading: false, error: action.payload };
    
    case 'SET_SEARCH_TERM': 
      return { ...state, searchTerm: action.payload };
    
    case 'SET_REGION_FILTER': 
      return { ...state, regionFilter: action.payload };
    
    case 'APPLY_FILTERS': { // تأكد من أن هذا مكتوب بشكل صحيح
      let results = state.countries;
      
      // تطبيق البحث
      if (state.searchTerm) {
        results = results.filter(country => 
          country.name.common.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
      }
      
      // تطبيق فلتر المنطقة
      if (state.regionFilter !== 'All') {
        results = results.filter(country => country.region === state.regionFilter);
      }
      
      return { ...state, filteredCountries: results };
    }
    
    case 'TOGGLE_DARK_MODE': 
      return { ...state, darkMode: !state.darkMode };
    
    default: 
      return state;
  }
}

export function CountryProvider({ children }) {
  const [state, dispatch] = useReducer(countryReducer, initialState);

  return (
    <CountryContext.Provider value={{ state, dispatch }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
}