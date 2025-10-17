import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import axios from "axios";
import Perks from "./Perks";
import PhotosUploader from "./PhotosUploader";

export default function PlaceForm({ onClose }) {
  const { action } = useParams();
  const [title, setTitle] = useState("");
  const [address, setAddress] = useState("");
  const [addPhotos, setAddPhotos] = useState([]);
  const [description, setDescription] = useState("");
  const [perks, setPerks] = useState("");
  const [extraInfo, setExtraInfo] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [maxGuests, setMaxGuests] = useState("");
  const [price, setPrice] = useState(100);
  const [redirectToPlacesList, setRedirectToPlacesList] = useState(false);
  useEffect(() => {
    if (action !== "new") {
      axios.get(`/places/${action}`).then((response) => {
        const { data } = response;
        setTitle(data.title);
        setAddress(data.address);
        setAddPhotos(data.photos);
        setDescription(data.description);
        setPerks(data.perks);
        setExtraInfo(data.extraInfo);
        setCheckIn(data.checkIn);
        setCheckOut(data.checkOut);
        setMaxGuests(data.maxGuests);
        setPrice(data.price);
      });
    }
  }, [action]);
  async function savePlace(ev) {
    ev.preventDefault();
    const placeData = {
      action,
      title,
      address,
      addPhotos,
      description,
      perks,
      extraInfo,
      checkIn,
      checkOut,
      maxGuests,
      price,
    };
    if (action !== "new") {
      // update
      await axios.put(`/places/${action}`, placeData);
      setRedirectToPlacesList(true);
    } else {
      // new palce
      await axios.post("/places", placeData);
    }
    setRedirectToPlacesList(true);
  }

  if (redirectToPlacesList) {
    return <Navigate to={"/account/places"} />;
  }

  return (
    <div className="p-4  rounded-lg shadow-md">
      <h2 className="text-xl font-semibold">Add a New Place</h2>
      <form onSubmit={savePlace}>
        <label className="block mt-2">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Apartment with a sea view"
        />

        <label className="block mt-2">Address</label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter address"
        />

        <label className="block mt-2">Photos</label>
        <PhotosUploader addPhotos={addPhotos} onChange={setAddPhotos} />

        <label className="block mt-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="block mt-2">Perks</label>
        <Perks selected={perks} onChange={setPerks} />

        <label className="block mt-2">Extra Info</label>
        <textarea
          value={extraInfo}
          onChange={(e) => setExtraInfo(e.target.value)}
        />

        <label className="block mt-2">Check In & Check Out Time</label>
        <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="m-1 text-sm">check-in time:</h3>
            <input
              type="text"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              placeholder="Check-in time"
            />
          </div>
          <div>
            <h3 className="m-1 text-sm">check-out time:</h3>
            <input
              type="text"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              placeholder="Check-out time"
            />
          </div>
          <div>
            <h3 className="m-1 text-sm">Max no of guests:</h3>
            <input
              type="number"
              value={maxGuests}
              onChange={(e) => setMaxGuests(e.target.value)}
              placeholder="Max guests"
            />
          </div>
          <div>
            <h3 className="m-1 text-sm">Price per night:</h3>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price per night"
            />
          </div>
        </div>

        <div className="text-center mt-4">
          <button className="bg-rose-500 text-white py-2 px-4 rounded-md">
            Save
          </button>
          <button
            type="button"
            className="ml-2 bg-gray-500 text-white py-2 px-4 rounded-md"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
