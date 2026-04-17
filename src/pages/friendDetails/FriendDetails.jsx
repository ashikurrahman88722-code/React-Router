import React from "react";
import { useLoaderData, useParams } from "react-router";
import { Clock, Archive, Trash2 } from "lucide-react";
import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router";


const FriendDetails = () => {
const { friendId } = useParams();
const friends = useLoaderData();
const foundFriend = friends.find(f => f.id === Number(friendId));
const [friend, setFriend] = useState(foundFriend);

const handleAction = useCallback((type) => {
  const newEntry = {
    id: Date.now(),
    type, // call / text / video
    name: friend.name,
    date: new Date().toISOString()
  };

  // get old timeline
  const stored = JSON.parse(localStorage.getItem("timeline")) || [];

  // add new
  const updated = [newEntry, ...stored];

  localStorage.setItem("timeline", JSON.stringify(updated));

  // 🔥 toast
  toast.success(`${type} logged with ${friend.name}`);
}, [friend.name]);
  const handleDelete = () => {
    setFriend(null);
  };

  
  if (!friend) {
    return (
      <h6 className="text-center mt-10 text-red-500 font-bold">
        Friend removed from this view
      </h6>
    );
  };
  const calculateNextDue = (daysSince, goalDays = 30) => {
  const today = new Date();

  // last contact date
  const lastContact = new Date();
  lastContact.setDate(today.getDate() - daysSince);

  // next due date
  const nextDue = new Date(lastContact);
  nextDue.setDate(lastContact.getDate() + goalDays);

  return nextDue;
};
const formatDate = (date) => {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};

  return (
    <div className="max-w-5xl mx-auto mt-6 mb-10 border rounded-xl p-4 md:p-6 bg-white shadow-sm">

  {/* Top Section */}
  <div className="flex flex-col md:flex-row justify-between gap-6">

    {/* Left: Profile */}
    <div className="flex gap-4">
      <img
        src={friend.picture}
        alt={friend.name}
        className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
      />

      <div>
        <h2 className="font-semibold text-base md:text-lg">{friend.name}</h2>

        <span className="text-xs bg-red-100 text-red-500 px-2 py-1 rounded-full inline-block mt-1">
          {friend.status}
        </span>

        <p className="text-xs text-gray-500 mt-2 max-w-xs">
          {friend.bio}
        </p>
      </div>
    </div>

    {/* Right: Stats */}
    <div className="grid grid-cols-3 gap-2 md:flex md:gap-4">
      <div className="bg-gray-50 px-3 md:px-6 py-3 md:py-4 rounded-lg text-center">
        <h3 className="font-bold text-sm md:text-lg">{friend.days_since_contact}</h3>
        <p className="text-[10px] md:text-xs text-gray-500">Days</p>
        <p className="text-[10px] md:text-xs text-gray-500">ago</p>
      </div>

      <div className="bg-gray-50 px-3 md:px-6 py-3 md:py-4 rounded-lg text-center">
        <h3 className="font-bold text-sm md:text-lg">{friend.goal}</h3>
        <p className="text-[10px] md:text-xs text-gray-500">Days</p>
        <p className="text-[10px] md:text-xs text-gray-500">Goal for</p>
        <p className="text-[10px] md:text-xs text-gray-500">met</p>
      </div>

      <div className="bg-gray-50 px-3 md:px-6 py-3 md:py-4 rounded-lg text-center">
        <h3 className="font-semibold text-[11px] md:text-sm">
          {formatDate(calculateNextDue(friend.days_since_contact))}
        </h3>
        <p className="text-[10px] md:text-xs text-gray-500">Next due date</p>
      </div>
    </div>
  </div>

  <hr className="my-4 md:my-6" />

  {/* Goal Section */}
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
    <div>
      <p className="text-sm font-medium">Relationship Goal</p>
      <p className="text-xs text-gray-500 mt-1">
        Connect every 30 days
      </p>
    </div>

    <button className="text-xs border px-3 py-1 rounded w-full md:w-auto">
      Edit
    </button>
  </div>

  <hr className="my-4 md:my-6" />

  {/* Bottom Section */}
  <div className="flex flex-col md:flex-row justify-between gap-4">

    {/* Actions Left */}
    <div className="flex flex-wrap gap-3 text-xs">
      <button className="flex items-center gap-1 text-gray-600 hover:text-black">
        <Clock size={14} /> Snooze
      </button>

      <button className="flex items-center gap-1 text-gray-600 hover:text-black">
        <Archive size={14} /> Archive
      </button>

      <button
        onClick={handleDelete}
        className="flex items-center gap-1 text-red-500 hover:text-red-600"
      >
        <Trash2 size={14} /> Delete
      </button>
    </div>

    {/* Action Buttons */}
    <div className="grid grid-cols-3 gap-2 md:flex md:gap-4">
      <Link to={`/timeline`}>
        <button
          onClick={() => handleAction("Call")}
          className="bg-blue-400 text-white px-3 md:px-6 py-2 md:py-3 rounded-lg flex flex-col items-center text-[10px] md:text-xs hover:bg-[#1a4332]"
        >
          <img src="/image/call.png" alt="" className="w-5 md:w-6" />
          Call
        </button>
      </Link>

      <Link to={`/timeline`}>
        <button
          onClick={() => handleAction("Text")}
          className="bg-blue-400 text-white px-3 md:px-6 py-2 md:py-3 rounded-lg flex flex-col items-center text-[10px] md:text-xs hover:bg-[#1a4332]"
        >
          <img src="/image/text.png" alt="" className="w-5 md:w-6" />
          Text
        </button>
      </Link>

      <Link to={`/timeline`}>
        <button
          onClick={() => handleAction("Video")}
          className="bg-blue-400 text-white px-3 md:px-6 py-2 md:py-3 rounded-lg flex flex-col items-center text-[10px] md:text-xs hover:bg-[#1a4332]"
        >
          <img src="/image/video.png" alt="" className="w-5 md:w-6" />
          Video
        </button>
      </Link>
    </div>
  </div>
</div>
  );
};

export default FriendDetails;