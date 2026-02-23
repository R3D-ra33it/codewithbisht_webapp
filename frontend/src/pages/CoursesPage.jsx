import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    apiClient
      .get("courses/items/")
      .then((res) => setCourses(res.data.results ?? res.data))
      .catch(() => setCourses([]));
  }, []);

  return (
    <section className="container-page">
      <div className="mb-6 flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Courses
        </h2>
        <p className="text-sm text-slate-400">
          End-to-end learning paths with modules, lessons, videos, and
          downloadable resources.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-2"
          >
            <h3 className="text-sm font-semibold text-white">
              {course.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-3">
              {course.short_description}
            </p>
            <p className="text-xs text-slate-500">
              Instructor:{" "}
              <span className="text-slate-200">{course.instructor_name}</span>
            </p>
            {course.is_paid ? (
              <p className="text-xs text-indigo-300 font-semibold mt-auto">
                Paid · ₹{course.price}
              </p>
            ) : (
              <p className="text-xs text-emerald-300 font-semibold mt-auto">
                Free course
              </p>
            )}
          </div>
        ))}
        {courses.length === 0 && (
          <p className="text-sm text-slate-500">
            No courses yet. Create one in the Django admin.
          </p>
        )}
      </div>
    </section>
  );
};

export default CoursesPage;

