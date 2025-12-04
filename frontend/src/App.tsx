import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Layout } from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Stocks from './pages/Stocks';
import Stats from './pages/Stats';
import Calendar from './pages/Calendar';
import { useTheme } from './hooks/useTheme';

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            refetchOnWindowFocus: false,
        },
    },
});

function App() {
    const { isDark } = useTheme();

    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: isDark ? '#1e293b' : '#fff',
                            color: isDark ? '#f8fafc' : '#0f172a',
                        },
                    }}
                />

                <Layout>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/stocks" element={<Stocks />} />
                        <Route path="/calendar" element={<Calendar />} />
                        <Route path="/stats" element={<Stats />} />

                        {/* Catch-all route */}
                        <Route path="*" element={
                            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                                <h2 className="text-4xl font-bold text-primary mb-4">404</h2>
                                <p className="text-xl text-muted-foreground">Page Not Found</p>
                            </div>
                        } />
                    </Routes>
                </Layout>
            </Router>
        </QueryClientProvider>
    );
}

export default App;
