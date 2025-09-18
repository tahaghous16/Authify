import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const { currentUser } = useSelector((state) => state.user);

  return (
    <header className="bg-gray-900 shadow-md fixed top-0 w-full z-50">
      <div className="flex justify-between items-center max-w-6xl mx-auto p-3">
        <Link to="/">
          <h1 className="font-bold text-sm sm:text-xl flex flex-wrap">
            <span className="text-blue-400">Authify</span>
          </h1>
        </Link>

        <ul className="flex gap-4 items-center">
          <Link to="/">
            <li className="hidden sm:inline text-gray-300 hover:text-blue-400 transition">
              Home
            </li>
          </Link>
          <Link to="/about">
            <li className="hidden sm:inline text-gray-300 hover:text-blue-400 transition">
              About
            </li>
          </Link>
          <Link to="/profile">
            {currentUser ? (
              <img
                className="rounded-full h-8 w-8 object-cover border border-blue-400"
                src={currentUser.avatar}
                alt="profile"
              />
            ) : (
              <li className="text-gray-300 hover:text-blue-400 transition">
                Sign in
              </li>
            )}
          </Link>
        </ul>
      </div>
    </header>
  );
};

export default Header;
