import { useContext, useState } from "react";
import { UserContext } from "../UserContext";
import { Link, Navigate, useParams } from "react-router-dom";
import axios from "axios";
import PlacesPage from "./PlacesPage";
import BookingsPage from "../BookingsPage";

export default function AccountPage() {
  const [redirect, setRedirect] = useState(null);
  const { ready, user, setUser } = useContext(UserContext);
  const { subpage } = useParams();
  const currentSubpage = subpage || "profile"; // ✅ Ensure default is "profile"

  async function logout() {
    await axios.post("/logout");
    setRedirect("/");
    setUser(null);
  }
  if (!ready) {
    return "Loading....";
  }
  if (ready && !user && !redirect) {
    return <Navigate to={"/login"} />;
  }

  function linkClasses(type) {
    return `inline-flex gap-1 py-2 px-6 rounded-full ${
      currentSubpage === type ? "bg-rose-500 text-white" : "bg-gray-200"
    }`;
  }

  if (redirect) {
    return <Navigate to={redirect} />;
  }

  return (
    <div>
      <nav className="w-full flex justify-center mt-8 gap-2 mb-8">
        <Link className={linkClasses("profile")} to={"/account"}>
          My profile
        </Link>
        <Link className={linkClasses("bookings")} to={"/account/bookings"}>
          My Bookings
        </Link>
        <Link className={linkClasses("places")} to={"/account/places"}>
          My Accommodations
        </Link>
      </nav>

      {currentSubpage === "profile" && (
        <div className="max-w-lg mx-auto text-center">
          Logged in as {user.name} ({user.email}) <br />
          <button onClick={logout} className="primary mt-2">
            Logout
          </button>
        </div>
      )}
      {currentSubpage === "places" && <PlacesPage />}
      {currentSubpage === "bookings" && <BookingsPage />}
    </div>
  );
}
