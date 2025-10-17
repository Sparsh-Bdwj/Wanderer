import { useState } from "react";
import PlacesList from "../PlacesList";
import PlaceForm from "../PlacesForm";
import { useParams } from "react-router-dom";

export default function PlacesPage() {
  const { action } = useParams();
  return <div>{action ? <PlaceForm /> : <PlacesList />}</div>;
}
