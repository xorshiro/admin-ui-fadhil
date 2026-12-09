/* eslint-disable react/prop-types */
import { useState } from "react";

function PostCard({ title, body }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div
      onClick={() => setClicked(true)}
      className={`${clicked ? "bg-blue-100" : "bg-white"} p-6 rounded-xl shadow hover:shadow-lg transition-colors duration-200 cursor-pointer flex flex-col h-full`}
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-3 capitalize leading-snug">
        {title}
      </h2>
      <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
    </div>
  );
}

export default PostCard;
