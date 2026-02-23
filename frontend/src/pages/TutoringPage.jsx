import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";
import { useAuth } from "../AuthContext";

const TutoringPage = () => {
  const { user } = useAuth();
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    apiClient
      .get("bookings/slots/")
      .then((res) => setSlots(res.data.results ?? res.data))
      .catch(() => setSlots([]));
  }, []);

  const bookSlot = async (slotId) => {
    await apiClient.post("bookings/items/", { slot: slotId, notes: "" });
    alert("Booking requested. Check your dashboard for status.");
  };

  return (
    <section className="container-page">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Tutoring sessions
        </h2>
        <p className="text-sm text-slate-400">
          Book 1:1 sessions for code reviews, mentoring, or career guidance.
        </p>
      </div>
      <div className="space-y-3">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex items-center justify-between text-sm"
          >
            <span className="text-slate-200">
              {new Date(slot.start_time).toLocaleString()} –{" "}
              {new Date(slot.end_time).toLocaleTimeString()}
            </span>
            <button
              onClick={() => bookSlot(slot.id)}
              disabled={!user || slot.is_booked}
              className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {slot.is_booked
                ? "Booked"
                : user
                ? "Book"
                : "Sign in to book"}
            </button>
          </div>
        ))}
        {slots.length === 0 && (
          <p className="text-sm text-slate-500">
            No tutoring slots published yet. Add them in the Django admin.
          </p>
        )}
      </div>
    </section>
  );
};

export default TutoringPage;

