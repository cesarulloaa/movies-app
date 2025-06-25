import { useNavigate } from "react-router";
import Button from "../../../componentes/Button";

export default function TheathersIndex() {
  const navigate = useNavigate()
  return (
    <>
      <h3>Theaters</h3>
      <Button onClick={()=> navigate('/theathers/create')}>Create Theater</Button>
    </>
  )
}
