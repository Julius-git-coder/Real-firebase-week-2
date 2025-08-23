import React from "react";
import Form from "../form";
import List from "../userList";
import useAuthStore from "../../store/AuthStore";

const Dashboard = () => {
  const { user, logout } = useAuthStore();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">
          Welcome {user?.name || user?.email}
        </h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Form />
        <List />
      </div>
    </div>
  );
};

export default Dashboard;
