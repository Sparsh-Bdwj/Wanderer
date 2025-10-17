import { useEffect, useState } from "react";
import axios from "axios";
import PlacePng from "./PlacePng";
import { Link } from "react-router-dom";
import BookingDetails from "./BookingDetails";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("/bookings")
      .then((response) => {
        setBookings(response.data);
      })
      .catch((error) => {
        console.error("Error fetching bookings:", error);
      });
  }, []); // ✅ Fixed: Added dependency array

  return (
    <div>
      <div>
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <Link
              to={`/account/bookings/${booking._id}`}
              key={booking._id}
              className="flex gap-4 mt-1 bg-gray-200 rounded-2xl overflow-hidden"
            >
              <div className="w-48">
                <PlacePng place={booking.place} />
              </div>
              <div className="mt-6">
                <h2 className="text-xl font-bold underline">
                  {booking.place.title}
                </h2>
                <BookingDetails booking={booking} />
              </div>
            </Link>
          ))
        ) : (
          <p>No bookings found.</p> // ✅ Show message when no bookings exist
        )}
      </div>
    </div>
  );
}
