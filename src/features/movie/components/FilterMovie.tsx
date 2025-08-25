import { useForm, type SubmitHandler } from "react-hook-form";
import Button from "../../../componentes/Button";

export default function FilterMovie() {

  const initialValues: FormType = {
    title: "",
    genreId: 0,
    upcomingReleases: false,
    inTheater: false
  }

  const {register, handleSubmit,reset, formState: {isSubmitting}} = useForm<FormType>({
    defaultValues: initialValues
  })

  const genres = [
    { id: 1, name: "Action" },
    { id: 2, name: "Comedy" },
    { id: 3, name: "Drama" },
    // Add more genres as needed
  ];

  const onSubmit: SubmitHandler <FormType> = async (data) => {
    console.log(data);  
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a network request
    reset(); // Reset the form after submission
    console.log(data);
  }

  return (
    <>
      <h3> Filter Movie </h3>
        <form className="row row-cols-lg-auto g-3 align-items-center" onSubmit={handleSubmit(onSubmit)}>
          
          <div className="col-12">
            <input type="text" id="title" placeholder="Movie Title" autoComplete="off" className="form-control" {...register('title')}/>
          </div>

          <div className="col-12">
            <select className="form-select" {...register('genreId')}>
              <option value="0">---Select a Genre---</option>
              {genres.map(genre => (
                <option key={genre.id} value={genre.id}>{genre.name}</option>
              ))}
            </select>
          </div>

          <div className="col-12">
            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="upcomingReleases" {...register('upcomingReleases')} />
              <label htmlFor="upcomingReleases">Upcoming Releases</label>
            </div>
          </div>

          <div className="col-12">
            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="inTheater" {...register('inTheater')}/>
              <label htmlFor="inTheater">In Theater</label>
            </div>
          </div>

          <div className="col-12">
            <Button disabled={isSubmitting} type="submit">Filter</Button>
            <Button onClick={()=>reset} className="btn btn-danger ms-2" >Clear</Button>
          </div>
        </form>
    </>
  )
}

interface FormType {
  title: string;
  genreId: number;
  upcomingReleases: boolean;
  inTheater: boolean;
}