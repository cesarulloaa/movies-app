import { useEffect, useState } from "react"
import { useParams } from "react-router"
import type GenreCreation from "../Models/GenreCreation.model"
import GenreForm from "./GenreForm"
import type { SubmitHandler } from "react-hook-form"
import Loading from "../../../componentes/Loading"


export default function EditGenre() {
  const { id } = useParams()

  const [model, setModel] = useState<GenreCreation | undefined>()

  useEffect(() => {
    const timerId = setTimeout(() => {
      setModel({ name: 'Drama' + id })
    }, 1000)

    return () => clearTimeout(timerId) // 🧹 Clean up the timer when the component unmounts
  }, [id])

  const onSubmit: SubmitHandler<GenreCreation> = async (data) => {
    console.log("Editing...")
    await new Promise(resolve => setTimeout(resolve, 2000))  // ⏱️ Wait 2 seconds (like we’re sending the data to a server)
    console.log(data) // 💻 Show the form data in the browser console
  }

  return (
    <>
      <h2>Edit genre</h2>
      
      {model ? <GenreForm model={model} onSubmit={onSubmit} /> : <Loading />}
    </>
  )
}
