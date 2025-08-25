import { useForm, type SubmitHandler } from "react-hook-form";
import type GenreCreation from "../Models/GenreCreation.model"
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "../../../componentes/Button";
import { NavLink } from "react-router-dom";
import { firstUpperCase } from "../../../validations/Validations";

export default function GenreForm(props: GenreFormProps) {

  // 📝 We set up the form with react-hook-form
  const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } = useForm<GenreCreation>({
    resolver: yupResolver(validationRules), // 🛡️ Use our validation rules with yup
    mode: 'onChange', // 👀 Validate the form as the user types
    defaultValues: props.model || {name: ''} // 📝 Set the initial values from the model
  })

  return (
    <>
      <form onSubmit={handleSubmit(props.onSubmit)}>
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


interface GenreFormProps {
  model?: GenreCreation;
  onSubmit: SubmitHandler<GenreCreation>;
}

const validationRules = yup.object({
  name: yup.string().required('Name is mandatory') // ❗ The name must not be empty
    .test(firstUpperCase()) // 🔠 Must start with a capital letter (custom rule)
})
