import { useParams } from "react-router"


export default function EditMovie() {

  const { id } = useParams()

  return (
    <>
      <div>EditMovie</div>
      <p>The id is {id}</p>
    </>
  )
}
