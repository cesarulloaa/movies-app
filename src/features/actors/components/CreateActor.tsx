import type { SubmitHandler } from "react-hook-form";
import ActorForm from "./ActorForm";
import type ActorCreation from "./models/ActorCreation.model";

export default function CreateActor() {

  const onSubmit: SubmitHandler<ActorCreation> = async (data) => {
    // Logic to handle form submission, e.g., API call to create actor
    console.log('Creating actor...');
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a network request
    console.log(data); 
  }

  return (
    <>
      <h3>Create Actor</h3>
      <ActorForm onSubmit={onSubmit} />
    </>
  )
}
