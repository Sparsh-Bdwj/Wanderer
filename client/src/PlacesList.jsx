import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PlacePng from "./PlacePng";

export default function PlacesList({ onAddNewClick }) {
  const [places, setPlaces] = useState([]);
  useEffect(() => {
    axios.get("/places").then(({ data }) => {
      setPlaces(data);
    });
  }, []);
  return (
    <div className="text-center">
      <Link
        to={"/account/places/new"}
        className="inline-flex gap-1 bg-rose-500 rounded-full text-white py-1 px-4 mt-4"
        onClick={onAddNewClick}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
        Add New Place
      </Link>
      <div className="mt-4">
        {places.length > 0 &&
          places.map((place, index) => (
            <Link
              key={index}
              to={`/account/places/${place._id}`}
              className="flex mt-2 cursor-pointer gap-4 bg-gray-200 rounded-2xl p-4"
            >
              <div className="flex  w-32 h-32 bg-gray-500 grow shrink-0 rounded-2xl">
                <PlacePng place={place} />
              </div>
              <div className="grow-0 shrink text-left">
                <h2 className="text-xl">{place.title}</h2>
                <p className="text-sm mt-2">{place.description}</p>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
}
