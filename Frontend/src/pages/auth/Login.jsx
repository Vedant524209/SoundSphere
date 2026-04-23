import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // handle input change
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // validation
    const validate = () => {
        if (!form.email || !form.password) {
            return "All fields are required";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            return "Invalid email format";
        }

        if (form.password.length < 6) {
            return "Password must be at least 6 characters";
        }

        return null;
    };

    // submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const err = validate();
        if (err) return setError(err);

        try {
            setLoading(true);
            setError("");

            await login(form);

            navigate("/");
        } catch (err) {
            setError("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950">
            <form
                onSubmit={handleSubmit}
                className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl w-80 shadow-lg"
            >
                <h2 className="text-2xl font-semibold text-green-500 mb-6 text-center">
                    Login
                </h2>

                {error && (
                    <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
                )}

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full p-2 mb-3 bg-black/40 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full p-2 mb-4 bg-black/40 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                    disabled={loading}
                    className="w-full bg-green-500 p-2 rounded-lg hover:bg-green-600 transition"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
};

export default Login;