// CountryDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { useCountry } from '../CountryContext';
import { useEffect, useState } from 'react';

export default function CountryDetail() {
  const { countryCode } = useParams();
  const { state } = useCountry();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountryDetails = async () => {
      try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
        const data = await response.json();
        setCountry(data[0]);
      } catch (error) {
        console.error('Error fetching country details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountryDetails();
  }, [countryCode]);

  const getBorderCountryName = (borderCode) => {
    const borderCountry = state.countries.find(c => c.cca3 === borderCode);
    return borderCountry ? borderCountry.name.common : borderCode;
  };

  if (loading) return <div className="loading">Loading country details...</div>;
  if (!country) return <div className="error">Country not found</div>;

  return (
    <div className="country-detail">
      <Link to="/" className="back-button">← Back</Link>
      <div className="country-detail-content">
        <img src={country.flags.png} alt={`Flag of ${country.name.common}`} />
        <div className="country-detail-info">
          <h1>{country.name.common}</h1>
          <div className="details-grid">
            <div>
              <p><strong>Native Name:</strong> {Object.values(country.name.nativeName || {})[0]?.common || 'N/A'}</p>
              <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
              <p><strong>Region:</strong> {country.region}</p>
              <p><strong>Sub Region:</strong> {country.subregion || 'N/A'}</p>
              <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
            </div>
            <div>
              <p><strong>Top Level Domain:</strong> {country.tld?.[0] || 'N/A'}</p>
              <p><strong>Currencies:</strong> {Object.values(country.currencies || {}).map(c => c.name).join(', ') || 'N/A'}</p>
              <p><strong>Languages:</strong> {Object.values(country.languages || {}).join(', ') || 'N/A'}</p>
            </div>
          </div>
          {country.borders && (
            <div className="border-countries">
              <strong>Border Countries:</strong>
              <div className="border-buttons">
                {country.borders.map(border => (
                  <Link key={border} to={`/country/${border}`} className="border-button">
                    {getBorderCountryName(border)}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}