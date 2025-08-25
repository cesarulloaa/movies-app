import { useEffect, useState } from "react"
import { useParams } from "react-router"
import type TheaterCreation from "../models/TheaterCreation.model"
import type { SubmitHandler } from "react-hook-form"
import TheaterForm from "./TheaterForm"
import Loading from "../../../componentes/Loading"


export default function EditTheater() {
  const { id } = useParams()

  const [model, setModel] = useState<TheaterCreation | undefined>()

  useEffect(() => {
    const timerId = setTimeout(() => {
      setModel({ name: 'Megacentro Edicion', latitude: 18.506983911933915, longitude: -69.85641912986466 }) // Simulate fetching data from an API
    }, 1000)

    return () => clearTimeout(timerId) // 🧹 Clean up the timer when the component unmounts
  }, [id]);


    const onSubmit: SubmitHandler<TheaterCreation> = async (data) => {
      console.log("Editing...")
      await new Promise(resolve => setTimeout(resolve, 2000))  // ⏱️ Wait 2 seconds (like we’re sending the data to a server)
      console.log(data) // 💻 Show the form data in the browser console
    }
  

  return (
    <>
      <div>EditTheater</div>
      {model ? <TheaterForm model={model} onSubmit={onSubmit} /> : <Loading />}
    </>
  )
}


