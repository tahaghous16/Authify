import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
  signOutUserStart,
} from "../redux/user/userSlice";

const Profile = () => {
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(updateUserFailure(data.message));
        return;
      }
      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
    } catch (error) {
      dispatch(updateUserFailure(error.message));
    }
  };

  const handleDeleteUser = async () => {
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());
      const res = await fetch("/api/auth/signout");
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 pt-14">
      <div className="bg-gray-800 shadow-lg rounded-2xl p-8 max-w-lg w-full border border-gray-700">
        <h1 className="text-3xl font-semibold text-center mb-7 text-blue-400">
          Profile
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <img
            alt="profile"
            src={currentUser.avatar}
            className="rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2 border border-blue-400"
          />

          <input
            type="text"
            placeholder="Username"
            id="username"
            onChange={handleChange}
            defaultValue={currentUser.username}
            className="bg-gray-700 text-gray-200 border border-gray-600 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="Email"
            id="email"
            defaultValue={currentUser.email}
            onChange={handleChange}
            className="bg-gray-700 text-gray-200 border border-gray-600 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            id="password"
            onChange={handleChange}
            className="bg-gray-700 text-gray-200 border border-gray-600 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            disabled={loading}
            className="bg-blue-500 text-white rounded-lg p-3 uppercase hover:bg-blue-600 disabled:opacity-70 transition"
          >
            {loading ? "Loading..." : "Update"}
          </button>

          <Link
            className="bg-green-600 text-white p-3 rounded-lg uppercase text-center hover:bg-green-700 transition"
            to={"/private-route"}
          >
            Go to Page
          </Link>
        </form>

        <div className="flex justify-between mt-5">
          <span
            onClick={handleDeleteUser}
            className="text-red-500 cursor-pointer hover:underline"
          >
            Delete account
          </span>
          <span
            onClick={handleSignOut}
            className="text-red-500 cursor-pointer hover:underline"
          >
            Sign out
          </span>
        </div>

        {/* Feedback messages */}
        {error && <p className="text-red-500 mt-5">{error}</p>}
        {updateSuccess && (
          <p className="text-green-400 mt-5">✅ User updated successfully!</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
