import { useNavigate } from "react-router"
import Button from "../../../componentes/Button";

export default function ActorsIdex() {
  const navigate = useNavigate();
  return (
    <>
      <h3>Actors</h3>
      <Button onClick={() => navigate('/actors/create')}>Create actor</Button>
    </>
  )
}
