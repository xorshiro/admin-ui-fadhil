/* eslint-disable react/prop-types */

function PostCard({ title, body }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-3 capitalize leading-snug">
        {title}
      </h2>
      <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
    </div>
  );
}

export default PostCard;
