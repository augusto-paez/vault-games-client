import { BrowserRouter } from 'react-router';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProfileProvider } from './context/ProfileContext.jsx';
import AppRouter from './router/AppRouter.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProfileProvider>
          <AppRouter />
        </ProfileProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
