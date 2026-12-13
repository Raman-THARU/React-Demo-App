import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Login from './Pages/Login';
import DetailPage from './Pages/DetailPage';
import MainPage from './Pages/Mainpage';

import ProtectedRoute from './components/ProtectedRoute';
import {
  AuthProvider,
  useAuth
} from './context/AuthContext';


// Redirect authenticated users away from Login
function LoginRoute() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated
    ? <Navigate to="/" replace />
    : <Login />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public Route */}
          <Route
            path="/login"
            element={<LoginRoute />}
          />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

            {/* Main Page */}
            <Route
              path="/"
              element={<MainPage />}
            />

            {/* User Detail Page */}
            <Route
              path="/users/:id"
              element={<DetailPage />}
            />

          </Route>

          {/* Unknown Routes */}
          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
