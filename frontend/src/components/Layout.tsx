import { Link, useNavigate } from 'react-router-dom';
import AuthService from '@/services/auth.service';
import { Button } from './Button';
import { LayoutDashboard, LogOut, User } from 'lucide-react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const user = AuthService.getCurrentUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navbar */}
            <nav className="border-b bg-white px-4 py-3 shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <Link to="/" className="text-xl font-bold tracking-tight text-blue-600">
                        AuthX
                    </Link>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <Link to="/profile">
                                    <span className="text-sm font-medium text-slate-700 hover:text-blue-600 flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        {user.username}
                                    </span>
                                </Link>
                                {user.roles.includes('ROLE_ADMIN') && (
                                    <Link to="/admin">
                                        <span className="text-sm font-medium text-slate-700 hover:text-blue-600 flex items-center gap-2">
                                            <LayoutDashboard className="h-4 w-4" />
                                            Admin
                                        </span>
                                    </Link>
                                )}
                                <Button variant="ghost" size="sm" onClick={handleLogout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link to="/login">
                                    <Button variant="ghost" size="sm">Login</Button>
                                </Link>
                                <Link to="/register">
                                    <Button size="sm">Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl p-4 py-8">
                {children}
            </main>
        </div>
    );
};

export default Layout;
