import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { apiRequest, saveAuth } from "../helper/helper";

const LogInPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      const auth = await apiRequest("/logIn", {
        method: "POST",
        body: JSON.stringify({ email: form.email.trim(), password: form.password }),
      });
      saveAuth(auth);
      toast.success(`Welcome back, ${auth.name}!`);
      navigate("/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-[calc(100vh-73px)] place-items-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-base-300 bg-base-100 p-7 shadow-xl shadow-base-300/40 sm:p-9">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">Good to see you</p>
          <h1 className="text-3xl font-black tracking-tight">Log in to Burger Builder</h1>
          <p className="mt-2 text-base-content/65">Your next great burger is just a few clicks away.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="form-control w-full">
            <span className="label-text mb-2 font-semibold">Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input input-bordered w-full"
              required
            />
          </label>
          <label className="form-control w-full">
            <span className="label-text mb-2 font-semibold">Password</span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
              className="input input-bordered w-full"
              required
            />
          </label>
          {error && <p role="alert" className="rounded-xl bg-error/10 px-4 py-3 text-sm text-error">{error}</p>}
          <button type="submit" className="btn btn-primary mt-2 w-full" disabled={isSubmitting}>
            {isSubmitting && <span className="loading loading-spinner loading-sm" />}
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-base-content/70">
          New here? <Link to="/signup" className="font-bold text-primary hover:underline">Create an account</Link>
        </p>
      </section>
    </main>
  );
};

export default LogInPage;
