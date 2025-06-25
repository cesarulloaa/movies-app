import { useParams } from "react-router"


export default function EditTheater() {
  const { id } = useParams()
  return (
    <>
      <div>EditTheater</div>
      <p>The id is {id}</p>
    </>
  )
}
