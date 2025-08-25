import { useEffect, useState } from "react"
import { useParams } from "react-router"
import type ActorCreation from "./models/ActorCreation.model"
import ActorForm from "./ActorForm"
import Loading from "../../../componentes/Loading"
import type { SubmitHandler } from "react-hook-form"

export default function EditActor() {
  const { id } = useParams()

  const [model, setModel] = useState<ActorCreation | undefined>(undefined)

  useEffect(() => {
    const timeId = setTimeout(() => {
      console.log('Fetching actor data for id:', id)
      // Logic to fetch actor data by id, e.g., API call
      setModel({ name: 'Tom' + id, dateOfBirth: new Date(), photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Tom_Holland_at_KCA_2022.jpg/330px-Tom_Holland_at_KCA_2022.jpg" }) // Simulated fetched data
    }, 1000);

    return () => clearTimeout(timeId); // Cleanup the timeout on component unmount

  }, [id])

   const onSubmit: SubmitHandler<ActorCreation> = async (data) => {
      // Logic to handle form submission, e.g., API call to create actor
      console.log('Editing actor...');
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a network request
      console.log(data); 
    }


  return (
    <>
      <div>Edit Actor</div>
      {model ? <ActorForm model={model} onSubmit={onSubmit}/> : <Loading />}
    </>
  )
}
