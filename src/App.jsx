import { BrowserRouter } from 'react-router';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProfileProvider } from './context/ProfileContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import ThemeToggle from './components/common/ThemeToggle.jsx';
import AppRouter from './router/AppRouter.jsx';

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ProfileProvider>
            <AppRouter />
            <ThemeToggle />
          </ProfileProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
