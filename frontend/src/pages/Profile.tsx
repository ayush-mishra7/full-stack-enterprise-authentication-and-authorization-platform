import AuthService from '@/services/auth.service';
import Layout from '@/components/Layout';

const Profile = () => {
    const currentUser = AuthService.getCurrentUser();

    return (
        <Layout>
            <div className="mx-auto max-w-3xl space-y-6">
                <header>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">User Profile</h1>
                    <p className="text-slate-600">Manage your account information</p>
                </header>

                <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 px-6 py-4">
                        <h3 className="font-semibold text-slate-900">Personal Information</h3>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label className="text-sm font-medium text-slate-500">Username</label>
                                <p className="mt-1 text-lg font-medium text-slate-900">{currentUser.username}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-500">Email</label>
                                <p className="mt-1 text-lg font-medium text-slate-900">{currentUser.email}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-500">User ID</label>
                                <p className="mt-1 font-mono text-sm text-slate-700 bg-slate-100 inline-block px-2 py-1 rounded">{currentUser.id}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-500">Roles</label>
                                <div className="mt-1 flex gap-2">
                                    {currentUser.roles && currentUser.roles.map((role: string, index: number) =>
                                        <span key={index} className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                            {role}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 px-6 py-4">
                        <h3 className="font-semibold text-slate-900">Token Info (Debug)</h3>
                    </div>
                    <div className="p-6">
                        <div className="space-y-2">
                            <p className="truncate text-xs text-slate-400"><strong>Access Token:</strong> {currentUser.accessToken?.substring(0, 20)}...</p>
                            <p className="truncate text-xs text-slate-400"><strong>Refresh Token:</strong> {currentUser.refreshToken?.substring(0, 20)}...</p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
