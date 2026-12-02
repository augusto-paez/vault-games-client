import { BrowserRouter } from 'react-router';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProfileProvider } from './context/ProfileContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Footer from './components/layout/Footer.jsx';
import AppRouter from './router/AppRouter.jsx';

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ProfileProvider>
            <div className="flex flex-col min-h-screen">
              <AppRouter />
              <Footer />
            </div>
          </ProfileProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
