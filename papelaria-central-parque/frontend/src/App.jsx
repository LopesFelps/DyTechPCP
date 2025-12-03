import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

// Layouts
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Páginas Públicas
import Home from './pages/Home';
import Orcamento from './pages/Orcamento';

// Páginas Admin
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Produtos from './pages/admin/Produtos';
import ProdutoForm from './pages/admin/ProdutoForm';
import Orcamentos from './pages/admin/Orcamentos';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Rotas Públicas */}
                    <Route
                        path="/"
                        element={
                            <>
                                <Header />
                                <Home />
                                <Footer />
                            </>
                        }
                    />
                    <Route
                        path="/orcamento"
                        element={
                            <>
                                <Header />
                                <Orcamento />
                                <Footer />
                            </>
                        }
                    />

                    {/* Login Admin */}
                    <Route path="/admin/login" element={<Login />} />

                    {/* Rotas Admin Protegidas */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <Dashboard />
                                </AdminLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/produtos"
                        element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <Produtos />
                                </AdminLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/produtos/novo"
                        element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <ProdutoForm />
                                </AdminLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/produtos/editar/:id"
                        element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <ProdutoForm />
                                </AdminLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/orcamentos"
                        element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <Orcamentos />
                                </AdminLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/pedidos"
                        element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <div className="bg-white rounded-lg shadow p-6">
                                        <h1 className="text-3xl font-bold text-primary-dark mb-2">
                                            Gestão de Pedidos
                                        </h1>
                                        <p className="text-gray-600">
                                            Funcionalidade em desenvolvimento...
                                        </p>
                                    </div>
                                </AdminLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Redireciona /admin para /admin/dashboard */}
                    <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

                    {/* 404 - Redireciona para home */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
