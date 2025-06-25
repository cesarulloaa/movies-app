import { useParams } from "react-router"


export default function EditGenre() {
  const {id} = useParams()
  return (
    <>
      <div>Edit genre</div>
      <p>The id is {id}</p>
    </>
  )
}
