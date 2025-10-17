import { useState } from "react";

export default function PlaceGallary({ place }) {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  if (showAllPhotos) {
    return (
      <div className="absolute inset-0 bg-black min-h-screen">
        {/* Fixed Close Button */}
        <button
          onClick={() => setShowAllPhotos(false)}
          className="fixed top-4 left-4 flex items-center gap-1 py-2 px-4 bg-white rounded-lg shadow-md shadow-gray-500 opacity-90 hover:opacity-100 z-50"
        >
          Close Photos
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
              d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </button>

        {/* Grid for Photos */}
        <div className="p-8 bg-black grid grid-cols-2 gap-3">
          {place?.photos?.length > 0 &&
            place.photos.map((photo, index) => (
              <div key={index} className="h-80">
                <img
                  className="w-full h-full object-cover rounded-lg"
                  src={`http://localhost:4000/uploads/${photo}`}
                />
              </div>
            ))}
        </div>
      </div>
    );
  }
  return (
    <div className="relative mt-8">
      <div className="grid gap-1 grid-cols-[2fr_1fr] lg:grid-cols-[2fr_1fr_1fr] rounded-3xl overflow-hidden">
        {/* First (large) image */}
        <div>
          {place.photos?.[0] && (
            <div>
              <img
                onClick={() => setShowAllPhotos(true)}
                className="aspect-square object-cover cursor-pointer"
                src={`http://localhost:4000/uploads/${place.photos[0]}`}
                alt=""
              />
            </div>
          )}
        </div>

        {/* Second column (2 stacked images) - Always visible */}
        <div className="grid">
          {place.photos?.[1] && (
            <img
              onClick={() => setShowAllPhotos(true)}
              className="aspect-square object-cover cursor-pointer"
              src={`http://localhost:4000/uploads/${place.photos[1]}`}
              alt=""
            />
          )}
          {place.photos?.[2] && (
            <div className="overflow-hidden">
              <img
                onClick={() => setShowAllPhotos(true)}
                className="aspect-square object-cover cursor-pointer relative top-2"
                src={`http://localhost:4000/uploads/${place.photos[2]}`}
                alt=""
              />
            </div>
          )}
        </div>

        {/* Third column (2 stacked images) - Only on large screens */}
        <div className="hidden lg:grid">
          {place.photos?.[3] && (
            <img
              onClick={() => setShowAllPhotos(true)}
              className="aspect-square object-cover cursor-pointer"
              src={`http://localhost:4000/uploads/${place.photos[3]}`}
              alt=""
            />
          )}
          {place.photos?.[4] && (
            <div className="overflow-hidden">
              <img
                onClick={() => setShowAllPhotos(true)}
                className="aspect-square object-cover cursor-pointer relative top-2"
                src={`http://localhost:4000/uploads/${place.photos[4]}`}
                alt=""
              />
            </div>
          )}
        </div>
      </div>

      {/* Show More Button */}
      {place.photos?.length > 5 && (
        <button
          onClick={() => setShowAllPhotos(true)}
          className="absolute cursor-pointer bottom-1 p-1 right-1 flex gap-1 justify-center opacity-80 bg-white rounded-xl shadow shadow-gray-500"
        >
          Show more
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
              d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Z"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
