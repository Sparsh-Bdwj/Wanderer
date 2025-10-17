import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AddressLink from "./AddressLink";
import BookingDetails from "./BookingDetails";
import PlaceGallary from "./PlaceGallery";

export default function BookingPage() {
  const { id } = useParams();
  const [booking, setBookings] = useState(null);
  useEffect(() => {
    if (id) {
      axios.get("/bookings/").then((res) => {
        const foundBooking = res.data.find(({ _id }) => _id == id);
        if (foundBooking) {
          setBookings(foundBooking);
        }
      });
    }
  }, [id]);
  if (!booking) return "";
  return (
    <div className="my-8">
      <h1 className="text-3xl">{booking.place.title}</h1>
      <AddressLink className="my-2 block" place={booking.place}></AddressLink>
      <PlaceGallary place={booking.place} />
      <div className="bg-gray-200 p-4 mb-4 rounded-2xl mt-4 ">
        <h2 className="font-bold">Your Booking Information:</h2>
        <BookingDetails booking={booking} />
      </div>
    </div>
  );
}
