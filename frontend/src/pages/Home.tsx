import Layout from '@/components/Layout';
import { Button } from '@/components/Button';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Users } from 'lucide-react';

const Home = () => {
    return (
        <Layout>
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
                    Secure Identity for the <span className="text-blue-600">Enterprise</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                    AuthX provides a production-ready authentication and authorization platform.
                    Built with Spring Boot 3, React, and strict security standards.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link to="/register">
                        <Button size="lg" className="px-8">Get Started</Button>
                    </Link>
                    <Link to="/login">
                        <Button variant="outline" size="lg">Live Demo</Button>
                    </Link>
                </div>

                <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-3">
                    <div className="flex flex-col items-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                        <div className="mb-4 rounded-full bg-blue-50 p-3 text-blue-600">
                            <ShieldCheck className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold">Bank-Grade Security</h3>
                        <p className="mt-2 text-sm text-slate-500">Stateless JWT authentication with refresh token rotation and BCrypt hashing.</p>
                    </div>

                    <div className="flex flex-col items-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                        <div className="mb-4 rounded-full bg-blue-50 p-3 text-blue-600">
                            <Users className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold">Role-Based Access</h3>
                        <p className="mt-2 text-sm text-slate-500">Granular User and Admin roles with protected API endpoints and UI guards.</p>
                    </div>

                    <div className="flex flex-col items-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                        <div className="mb-4 rounded-full bg-blue-50 p-3 text-blue-600">
                            <Lock className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold">Modern Tech Stack</h3>
                        <p className="mt-2 text-sm text-slate-500">Built with Spring Boot 3.2, React 18, TypeScript, TailwindCSS and PostgreSQL.</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Home;
