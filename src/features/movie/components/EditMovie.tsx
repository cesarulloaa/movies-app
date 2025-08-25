import { useParams } from "react-router"
import type MovieCreation from "../models/MovieCreation.model";
import type { SubmitHandler } from "react-hook-form";
import MovieForm from "./MovieForm";
import { useEffect, useState } from "react";
import Loading from "../../../componentes/Loading";
import type Genre from "../../genres/Models/Genre.model";
import type Theater from "../../theathers/models/Theater.model";
import type ActorMovie from "../models/ActorMovie";



export default function EditMovie() {

  const { id } = useParams()

  const [model, setModel] = useState<MovieCreation | undefined>(undefined)

  useEffect(() => {
    const timeId = setTimeout(() => {
      console.log('Fetching movie data for id:', id)
      // Logic to fetch actor data by id, e.g., API call
      setModel({ title: 'Spider-Man: Brand New Date', releaseDate: 'Por definir', trailer: 'Por definir', poster: "https://static.vecteezy.com/system/resources/previews/007/126/739/non_2x/question-mark-icon-free-vector.jpg" }) // Simulated fetched data
    }, 1000);

    return () => clearTimeout(timeId); // Cleanup the timeout on component unmount

  }, [id])


  const onSubmit: SubmitHandler<MovieCreation> = async (data) => {
    // Logic to handle form submission, e.g., API call to create actor
    console.log('Editing movie...');
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a network request
    console.log(data);
  }

  const genresSelected: Genre[] = [{ id: 2, name: "Comedy" }];
  const genresNotSelected: Genre[] = [
    { id: 1, name: "Action" },
    { id: 3, name: "Drama" },
    { id: 4, name: "Horror" }
  ];

  const theatersSelected: Theater[] = [{ id: 1, name: "Agora", latitude: 0, longitude: 0 }];
  const theatersNotSelected: Theater[] = [
    { id: 2, name: "Sambil", latitude: 0, longitude: 0 },
    { id: 3, name: "Megacentro", latitude: 0, longitude: 0 }
  ];

  const actorsSelected: ActorMovie[] = [
    { id: 5, name: "Chris Hemsworth", character: "Thor", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Chris_Hemsworth_by_Gage_Skidmore_3.jpg/330px-Chris_Hemsworth_by_Gage_Skidmore_3.jpg" }
  ]

  return (
    <>
      <div>EditMovie</div>
      {model ? <MovieForm model={model} onSubmit={onSubmit} genresNotSelected={genresNotSelected} genresSelected={genresSelected}
        theatersSelected={theatersSelected} theatersNotSelected={theatersNotSelected} actorsSelected={actorsSelected}
      /> : <Loading />}

    </>
  )
}
