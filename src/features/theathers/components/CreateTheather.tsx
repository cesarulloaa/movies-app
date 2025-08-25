import type { SubmitHandler } from "react-hook-form";
import type TheaterCreation from "../models/TheaterCreation.model";
import TheaterForm from "./TheaterForm";


export default function CreateTheather() {

  const onSubmit: SubmitHandler<TheaterCreation> = async (data) => {
    // Logic to handle the submission of the theater creation form
    console.log("Creating theater...");
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a network request
    console.log("Theater created:", data);
  };

  return (
   <>
     <h3>Create Theater</h3>
     <TheaterForm onSubmit={onSubmit}/>
   </>
  )
}
