
import { type SubmitHandler } from "react-hook-form";
import type GenreCreation from "../Models/GenreCreation.model";
import GenreForm from "./GenreForm";


export default function CreateGenre() {


  // 🚀 This function runs when the form is submitted
  const onSubmit: SubmitHandler<GenreCreation> = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 2000))  // ⏱️ Wait 2 seconds (like we’re sending the data to a server)
    console.log(data) // 💻 Show the form data in the browser console
  }

  return (
    <>
      <h3> Create Genre </h3>

      <GenreForm onSubmit={onSubmit}/>
    </>
  )
}
