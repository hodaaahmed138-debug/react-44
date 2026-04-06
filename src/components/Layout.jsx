// Layout.jsx
import { useCountry } from '../CountryContext';

export default function Layout({ children }) {
  const { state, dispatch } = useCountry();
  
  return (
    <div className={`app ${state.darkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className="header">
        <h1>Where in the world?</h1>
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
          className="theme-toggle"
        >
          {state.darkMode ? ' Light Mode' : ' Dark Mode'}
        </button>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}