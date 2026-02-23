import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    apiClient
      .get("services/items/")
      .then((res) => setServices(res.data.results ?? res.data))
      .catch(() => setServices([]));
  }, []);

  const submitInquiry = async (e) => {
    e.preventDefault();
    if (!selected) return;
    await apiClient.post("services/inquiries/", {
      service: selected.id,
      ...form,
    });
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="container-page grid gap-10 md:grid-cols-[2fr,1.2fr]">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Services
        </h2>
        <p className="text-sm text-slate-400 mb-5">
          Freelance work, consulting, and mentoring. Pick a service and send an
          inquiry.
        </p>
        <div className="space-y-3">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelected(service)}
              className={`w-full text-left rounded-2xl border p-4 bg-slate-900/60 hover:border-indigo-500/60 transition-colors ${
                selected?.id === service.id
                  ? "border-indigo-500/80"
                  : "border-slate-800"
              }`}
            >
              <h3 className="text-sm font-semibold text-white">
                {service.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2">
                {service.short_description}
              </p>
            </button>
          ))}
          {services.length === 0 && (
            <p className="text-sm text-slate-500">
              No services created yet. Add them from the admin.
            </p>
          )}
        </div>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h3 className="text-sm font-semibold text-white mb-1">
          Service inquiry
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Fill in your details and I&apos;ll get back to you.
        </p>
        {submitted && (
          <p className="text-xs text-emerald-300 mb-3">
            Thanks! Your inquiry has been sent.
          </p>
        )}
        <form onSubmit={submitInquiry} className="space-y-3">
          <input
            type="text"
            placeholder="Your name"
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <textarea
            placeholder="What do you need help with?"
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm h-24"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />
          <button
            type="submit"
            disabled={!selected}
            className="w-full rounded-lg bg-indigo-500 text-white text-sm font-medium py-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {selected ? `Contact about "${selected.title}"` : "Select a service"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ServicesPage;

