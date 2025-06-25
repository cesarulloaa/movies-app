import { useParams } from "react-router"

export default function EditActor() {
  const { id } = useParams()
  return (
    <>
      <div>Edit Actor</div>
      <p>The id is {id}</p>
    </>
  )
}
