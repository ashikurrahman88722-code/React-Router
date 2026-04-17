import React, { useEffect, useState } from "react";


const TimeLine = () => {
  const [timeline] = useState(() => {
    return JSON.parse(localStorage.getItem("timeline")) || [];
  });
  const [filter, setFilter] = useState("All");

  useEffect(() => {
  }, []);

  const filteredData =
    filter === "All"
      ? timeline
      : timeline.filter(item => item.type === filter);

  const getIcon = (type) => {
    if (type === "Call") return <img src = "/image/call.png" alt="" />;
    if (type === "Text") return <img src = "/image/text.png" alt="" />;
    if (type === "Video") return <img src = "/image/video.png" alt="" />;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">

      <h2 className="text-2xl font-bold mb-4">Timeline</h2>
      <div className="flex items-center gap-3 mb-6">

<select
        className="border px-3 py-2 mb-6 rounded"
        onChange={(e) => setFilter(e.target.value)}
      > 
        <option value="All">Filter timeline</option>
          <option value="Call">Call</option>
          <option value="Text">Text</option>
          <option value="Video">Video</option>
      </select></div>
      <div className="space-y-3">
        {filteredData.map(item => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg"
          >
            <div>{getIcon(item.type)}</div>

            <div>
              <p className="text-sm font-medium">
                {item.type} with {item.name}
              </p>
              <p className="text-xs text-gray-500">
                {formatDate(item.date)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeLine;