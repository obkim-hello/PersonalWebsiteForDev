import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@contexts/AuthContext';
import { Navbar } from '@components/Navbar';
import { Footer } from '@components/Footer';
import { ProtectedRoute } from '@components/ProtectedRoute';
import Home from './Home';
import Projects from './Projects';
import ProjectDetail from './ProjectDetail';
import Login from './Login';
import Admin from './Admin';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-full flex flex-col bg-github-light-bg text-github-light-text dark:bg-github-dark-bg dark:text-github-dark-text">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin>
                  <Admin />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
