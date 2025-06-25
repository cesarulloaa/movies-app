
import { NavLink } from "react-router";
import Button from "../../../componentes/Button";
import { useForm, type SubmitHandler } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { firstUpperCase } from "../../../validations/Validations";


export default function CreateGenre() {
  // 📝 We set up the form with react-hook-form
  const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } = useForm<FormType>({
    resolver: yupResolver(validationRules), // 🛡️ Use our validation rules with yup
    mode: 'onChange' // 👀 Validate the form as the user types
  })

  // 🚀 This function runs when the form is submitted
  const onSubmit: SubmitHandler<FormType> = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 2000))  // ⏱️ Wait 2 seconds (like we’re sending the data to a server)
    console.log(data) // 💻 Show the form data in the browser console
  }

  return (
    <>
      <h3> Create Genre </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="Name">Name</label>
          <input type="text" autoComplete="off" className="form-control" {...register('name')} />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>

        <div className="mt-2">
          <Button type="submit" disabled={!isValid || isSubmitting}>{isSubmitting ? 'Sending...' : 'Submit'}</Button>
          <NavLink to="/genres" className="btn btn-secondary ms-2">Cancel</NavLink>
        </div>

      </form>
    </>
  )
}


// 📐 This interface tells TypeScript what kind of data the form will use

interface FormType {
  name: string
}

// 📏 These are the rules for checking the form input

const validationRules = yup.object({
  name: yup.string().required('Name is mandatory') // ❗ The name must not be empty
    .test(firstUpperCase()) // 🔠 Must start with a capital letter (custom rule)
})
