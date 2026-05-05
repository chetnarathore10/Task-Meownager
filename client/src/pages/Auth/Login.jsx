import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "../../components/Auth/AuthLayout";
import { Mail, Lock, Loader2, AlertCircle } from "lucide-react";

// Forced change to reset cache
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.detail || "Failed to login. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Meow Again!"
            subtitle="Access your territories in Task Meownager"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r-md flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-200 font-medium">{error}</p>
                    </div>
                )}

                <div>
                    <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">
                        Cat ID (Email)
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                            <Mail className="w-5 h-5" />
                        </div>
                        <input
                            type="email"
                            required
                            className="block w-full pl-10 pr-3 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm text-slate-200 placeholder-slate-600"
                            placeholder="kitty@clowder.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest">
                            Catnip Code
                        </label>
                        <NavLink
                            to="/forgot-password"
                            className="text-xs font-bold text-orange-400 hover:text-orange-300"
                        >
                            Lost your yarn?
                        </NavLink>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                            <Lock className="w-5 h-5" />
                        </div>
                        <input
                            type="password"
                            required
                            className="block w-full pl-10 pr-3 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm text-slate-200 placeholder-slate-600"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-orange-500/20 text-sm font-black text-white bg-gradient-to-r from-orange-500 to-pink-600 hover:shadow-orange-500/40 focus:outline-none transition-all disabled:opacity-50 uppercase tracking-widest"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        "Enter Clowder"
                    )}
                </button>

                <div className="text-center">
                    <p className="text-sm font-medium text-slate-500">
                        New to the clowder?{" "}
                        <NavLink
                            to="/register"
                            className="font-bold text-orange-400 hover:text-orange-300"
                        >
                            Join Now
                        </NavLink>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
};

export default Login;
