import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStethoscope,
  faPhone,
  faLocationDot,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  const API_ROOT =
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    "http://localhost:5001";
  const API_BASE = /\/api\/?$/.test(API_ROOT.replace(/\/$/, ""))
    ? API_ROOT.replace(/\/$/, "")
    : `${API_ROOT.replace(/\/$/, "")}/api`;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("ok");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setStatus(err.message || "Failed to send");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="mx-4 mt-6 md:mx-8 mb-20">
        <div className="max-w-[1200px] mx-auto relative overflow-hidden rounded-[32px] bg-[#e9eaff]">
          <div className="pointer-events-none absolute -left-10 bottom-8 h-44 w-44 rounded-full bg-white/50 blur-2xl" />
          <div className="pointer-events-none absolute -right-8 bottom-6 h-48 w-48 rounded-full bg-white/50 blur-2xl" />

          <div className="relative flex flex-col items-center px-6 py-28 md:py-36 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-slate-900">
              Contact us
            </h1>

            <div className="mt-10">
              <div className="flex items-center justify-center gap-2 rounded-full bg-[#4753BF] px-7 py-3 text-sm md:text-base font-semibold text-white shadow-lg">
                <Link to="/" className="hover:underline">
                  Home
                </Link>
                <span>/</span>
                <span>Contact Us</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-4 md:mx-8 mb-20">
        <div className="max-w-[1200px] mx-auto grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="text-[#4753BF] flex items-center gap-2 font-semibold">
              <FontAwesomeIcon icon={faStethoscope} className="text-[18px]" />
              <span>Contact Us</span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight text-slate-900">
              Reach out for questions
            </h2>
            <p className="text-slate-600">
              We take the time to understand your individual needs and goals,
              creating customized treatment plans to help you achieve optimal
              oral health.
            </p>

            <div className="space-y-6 mt-4">
              <div className="flex items-start gap-4 rounded-3xl bg-indigo-50 p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#4753BF] text-white">
                  <FontAwesomeIcon icon={faPhone} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">Contact Details</h3>
                  <p className="text-slate-600">+01-787-582-568</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-indigo-50 p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#4753BF] text-white">
                  <FontAwesomeIcon icon={faLocationDot} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">Address</h3>
                  <p className="text-slate-600">
                    403, Port Washington Road, Canada
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-indigo-50 p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#4753BF] text-white">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">Email Us</h3>
                  <p className="text-slate-600">info@domain.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5 text-center">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Enter Your Name"
                required
                className="w-full rounded-2xl bg-indigo-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#4753BF]"
              />
              <div className="grid gap-4 md:grid-cols-3">
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Enter Your Email"
                  required
                  className="w-full rounded-2xl bg-indigo-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#4753BF]"
                />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter Your Number"
                  className="w-full rounded-2xl bg-indigo-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#4753BF]"
                />
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-2xl bg-indigo-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#4753BF]"
                />
              </div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="6"
                placeholder="Write Message.."
                required
                className="w-full rounded-2xl bg-indigo-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#4753BF]"
              />
              <button
                type="submit"
                disabled={loading}
                className="mx-auto block rounded-full bg-[#4753BF] px-8 py-3 font-semibold text-white shadow hover:opacity-95 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Submit Now"}
              </button>

              {status === "ok" && (
                <p className="mt-2 text-center text-green-600 text-sm">
                  Message sent successfully 
                </p>
              )}
              {status && status !== "ok" && (
                <p className="mt-2 text-center text-red-600 text-sm">
                  Failed: {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className="mx-4 md:mx-8 mb-24">
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="text-[#4753BF] flex items-center justify-center gap-2 font-semibold">
            <FontAwesomeIcon icon={faStethoscope} className="text-[18px]" />
            <span>How To Reach Us</span>
          </div>
          <h3 className="mt-3 text-4xl font-semibold text-slate-900">
            Get in touch with us
          </h3>
          <p className="mt-3 text-slate-600">
            The goal of our clinic is to deliver compassionate care and
            exceptional medical services...
          </p>
        </div>

        <div className="mt-10 max-w-[1200px] mx-auto rounded-[28px] shadow-sm overflow-hidden">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.903230269664!2d-73.98513068459363!3d40.75889607932653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855d2f6c1d7%3A0x7a2f6a0c0c1c7b9!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1700000000000"
            className="w-full h-[clamp(260px,45vw,420px)] rounded-[28px]"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </>
  );
}
