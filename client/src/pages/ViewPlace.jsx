import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookinWidget from "../BookingWidget";
import PlaceGallary from "../PlaceGallery";
import AddressLink from "../AddressLink";

function ViewPlace() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  useEffect(() => {
    if (!id) return;
    axios.get(`/places/${id}`).then((response) => {
      setPlace(response.data);
    });
  }, [id]);
  if (!place) return;

  return (
    <div className="mt-8 bg-gray-100 -mx-8 p-8">
      <h1 className="text-3xl">{place.title}</h1>
      <AddressLink place={place} />
      <PlaceGallary place={place} />
      <div className="grid gap-4 mt-8 grid-cols-1 md:grid-cols-[2fr_1fr]">
        <div>
          <div className="my-4">
            <h2 className="font-bold text-xl mb-4">Description</h2>
            {place.description}
          </div>
          Check-In: {place.checkIn}
          <br />
          Check-out: {place.checkOut}
          <br />
          Max-Guests: {place.maxGuests}
        </div>
        <div>
          <BookinWidget place={place} />
        </div>
      </div>
      <hr className="m-10 opacity-30" />
      <div className="my-4">
        <h2 className="font-bold text-xl mb-4">Extra Info</h2>
        {place.extraInfo}
      </div>
    </div>
  );
}

export default ViewPlace;
