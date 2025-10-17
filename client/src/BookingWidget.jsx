import React, { useContext, useEffect, useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import axios from "axios";
import { Navigate } from "react-router-dom";
import { UserContext } from "./UserContext";

function BookingWidget({ place }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [userName, setUserName] = useState("");
  const [mobile, setMobile] = useState("");
  const [redirect, setRedirect] = useState("");
  const { user } = useContext(UserContext);

  useEffect(() => {
    if (user) {
      setUserName(user.name);
    }
  }, [user]);
  let numberOfNights = 0;
  if (checkIn && checkOut) {
    numberOfNights = differenceInCalendarDays(
      new Date(checkOut),
      new Date(checkIn)
    );
  }
  async function bookThisPlace() {
    const data = {
      checkIn,
      checkOut,
      numberOfGuests,
      userName,
      mobile,
      place: place._id,
      price: numberOfNights * place.price,
    };
    const response = await axios.post("/bookings", data);
    const bookingId = response.data._id;
    setRedirect(`/account/bookings/${bookingId}`);
  }
  if (redirect) {
    return <Navigate to={redirect} />;
  }
  return (
    <div className="bg-white p-4 shadow rounded-2xl">
      <div className="text-2xl text-center">
        Price: {place.price}/ pre night
      </div>

      <div className="border border-gray-400 rounded-2xl mt-4">
        <div className="flex rounded-2xl">
          <div className="p-4 border-r border-gray-400 ">
            <label>Check In:</label>
            <input
              value={checkIn}
              type="date"
              onChange={(ev) => setCheckIn(ev.target.value)}
            />
          </div>
          <div className="p-4">
            <label>Check Out:</label>
            <input
              onChange={(ev) => setCheckOut(ev.target.value)}
              value={checkOut}
              type="date"
            />
          </div>
        </div>
        <div className="">
          <div className="p-4 border border-gray-400 ">
            <label>Number of Guests:</label>
            <input
              onChange={(ev) => setNumberOfGuests(ev.target.value)}
              value={numberOfGuests}
              className=" rounded"
              type="number"
            />
          </div>
        </div>

        {numberOfNights > 0 && (
          <div>
            <div className="p-4 border  border-gray-400 ">
              <label>Your full Name: </label>
              <input
                value={userName}
                type="text"
                onChange={(ev) => setUserName(ev.target.value)}
              />
            </div>
            <div className="p-4  ">
              <label>Your Mobile No: </label>
              <input
                value={mobile}
                type="tel"
                onChange={(ev) => setMobile(ev.target.value)}
              />
            </div>
          </div>
        )}
      </div>
      <button onClick={bookThisPlace} className="primary mt-4">
        Book this place
        {numberOfNights > 0 && (
          <span>{" for $" + numberOfNights * place.price}</span>
        )}
      </button>
    </div>
  );
}

export default BookingWidget;
