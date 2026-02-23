import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";

const VideosPage = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    apiClient
      .get("videos/items/")
      .then((res) => setVideos(res.data.results ?? res.data))
      .catch(() => setVideos([]));
  }, []);

  return (
    <section className="container-page">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Videos
        </h2>
        <p className="text-sm text-slate-400">
          Bite-sized lessons and walkthroughs. Embedded YouTube or uploaded
          screencasts.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {videos.map((video) => (
          <div
            key={video.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-2"
          >
            <h3 className="text-sm font-semibold text-white">{video.title}</h3>
            <p className="text-xs text-slate-500 line-clamp-3">
              {video.description}
            </p>
            {video.youtube_url && (
              <a
                href={video.youtube_url}
                target="_blank"
                rel="noreferrer"
                className="mt-auto text-xs text-indigo-300 hover:text-indigo-200"
              >
                Watch on YouTube →
              </a>
            )}
          </div>
        ))}
        {videos.length === 0 && (
          <p className="text-sm text-slate-500">
            No videos yet. Add a video via Django admin.
          </p>
        )}
      </div>
    </section>
  );
};

export default VideosPage;

