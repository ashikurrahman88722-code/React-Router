import React from 'react';
import { Link } from 'react-router';
const FriendCard = ({friend}) => {
    const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case "overdue":
      return "bg-red-100 text-red-500";
    case "almost due":
      return "bg-yellow-100 text-yellow-600";
    case "on-track":
      return "bg-green-100 text-green-600";
    default:
      return "bg-gray-100 text-gray-500";
  }
};
    return (
        <Link to={`/friendDetails/${friend.id}`}>
        <div>
              <div
            key={friend.id}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition hover:scale-105"
          >
           
            <img
              src={friend.picture}
              alt={friend.name}
              className="w-16 h-16 rounded-full object-cover mb-4"
            />

            
            <h3 className="font-semibold text-lg">{friend.name}</h3>

            
            <p className="text-sm text-gray-400 mb-3">
              {friend.days_since_contact}d ago
            </p>

            
            <div className="flex flex-wrap justify-center gap-2 mb-3">
              {friend.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(
                friend.status
              )}`}
            >
              {friend.status}
            </span>
          </div>
        </div>
        </Link>
    );
};

export default FriendCard;