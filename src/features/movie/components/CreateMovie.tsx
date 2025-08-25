import type { SubmitHandler } from "react-hook-form";
import type MovieCreation from "../models/MovieCreation.model";
import MovieForm from "./MovieForm";
import type Genre from "../../genres/Models/Genre.model";
import type Theater from "../../theathers/models/Theater.model";


export default function CreateMovie() {

  const onSubmit: SubmitHandler<MovieCreation> = async (data) => {
    // Logic to handle the submission of the theater creation form
    console.log("Creating movie...");
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a network request
    console.log("Movie created:", data);
  };

  const genresSelected: Genre[] = [];
  const genresNotSelected: Genre[] = [
    { id: 1, name: "Action" },
    { id: 2, name: "Comedy" },
    { id: 3, name: "Drama" },
    { id: 4, name: "Horror" }
  ];

  const theatersSelected: Theater[] = [];
  const theatersNotSelected: Theater[] = [
    { id: 1, name: "Agora", latitude: 0, longitude: 0 },
    { id: 2, name: "Sambil", latitude:  0, longitude: 0},
    { id: 3, name: "Megacentro", latitude: 0, longitude: 0 }
  ];

  return (
    <>
      <h3>Create Movie</h3>
      <MovieForm onSubmit={onSubmit}
        genresSelected={genresSelected}
        genresNotSelected={genresNotSelected}

        theatersSelected={theatersSelected}
        theatersNotSelected={theatersNotSelected}
        actorsSelected={[]}
      />
    </>

  )
}
