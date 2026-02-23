import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";
import { useAuth } from "../AuthContext";

const DashboardPage = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;
    apiClient
      .get("courses/enrollments/")
      .then((res) => setEnrollments(res.data.results ?? res.data))
      .catch(() => setEnrollments([]));
    apiClient
      .get("bookings/items/")
      .then((res) => setBookings(res.data.results ?? res.data))
      .catch(() => setBookings([]));
  }, [user]);

  if (!user) {
    return (
      <section className="container-page">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Your dashboard
        </h2>
        <p className="text-sm text-slate-500">
          Sign in (via Django admin for now) to see your enrollments and
          tutoring bookings.
        </p>
      </section>
    );
  }

  return (
    <section className="container-page grid gap-8 md:grid-cols-2">
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Course progress
        </h3>
        <div className="space-y-3">
          {enrollments.map((enrollment) => (
            <div
              key={enrollment.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm"
            >
              <p className="font-medium text-slate-100">
                {enrollment.course_title ?? "Course"}
              </p>
              <p className="text-xs text-slate-500">
                Progress: {enrollment.progress ?? 0}%
              </p>
            </div>
          ))}
          {enrollments.length === 0 && (
            <p className="text-sm text-slate-500">
              You&apos;re not enrolled in any courses yet.
            </p>
          )}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Tutoring bookings
        </h3>
        <div className="space-y-3">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm"
            >
              <p className="text-slate-100">
                Slot #{booking.slot} – Status:{" "}
                <span className="font-medium text-indigo-300">
                  {booking.status}
                </span>
              </p>
            </div>
          ))}
          {bookings.length === 0 && (
            <p className="text-sm text-slate-500">
              No bookings yet. Book a tutoring slot to see it here.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;

