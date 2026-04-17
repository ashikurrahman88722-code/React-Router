
import { useLoaderData, useNavigation } from "react-router";
import FriendCard from "../ui/FriendCard";
import React from "react";
const AllFriends = () => {
  const friends = useLoaderData();
const navigation = useNavigation();

  if (navigation.state === "loading") {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  return (
    
    <div className="my-10 px-4">
      <h2 className="flex items-center justify-center text-2xl font-bold mb-6">All Friends</h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {friends.map((friend, ind) => {
           return <FriendCard key={ind} friend={friend}/>
        })}
      </div>
    </div>
  );
};

export default AllFriends;