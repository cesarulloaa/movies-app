import { useForm, type SubmitHandler } from "react-hook-form";
import type ActorCreation from "./models/ActorCreation.model";
import Button from "../../../componentes/Button";
import { NavLink } from "react-router-dom";
import * as yup from "yup";
import { firstUpperCase, noFutureDate } from "../../../validations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";
import SelectImages from "../../../componentes/SelectImages";


export default function ActorForm(props: ActorFormProps) {

    const {register, handleSubmit, setValue, formState: {errors, isValid, isSubmitting}} = useForm<ActorCreation>({
        resolver: yupResolver(validationRules), 
        mode: "onChange",
        defaultValues: props.model ?? { name: ''}
    }); 

    const actualPhotoUrl: string | undefined = typeof(props.model?.photo) === 'string' ? props.model?.photo : undefined;


  return (
    <form onSubmit={handleSubmit(props.onSubmit)}>
        <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text"  id="name" autoComplete="off" className="form-control" {...register('name')} />
            {errors.name && <p className="error">{errors.name.message}</p>}
        </div>

        <div className="form-group">
            <label htmlFor="dateOfBirth">Date of Birth</label>
            <input type="date"  id="dateOfBirth" autoComplete="off" className="form-control" {...register('dateOfBirth')} />
            {errors.dateOfBirth && <p className="error">{errors.dateOfBirth.message}</p>}
        </div>

        <SelectImages label="Photo" imageUrl={actualPhotoUrl} imageSelected={(photo) => setValue('photo', photo)} /> 

        <div className="mt-2">
            <Button type="submit" disabled={!isValid || isSubmitting}>{isSubmitting ? '...Sending': 'Sent'}</Button>
            <NavLink className="btn btn-secondary ms-2" to={"/actors"}>Cancel</NavLink>
        </div>

    </form>
  )
}

interface ActorFormProps {
    model?: ActorCreation;
    onSubmit: SubmitHandler<ActorCreation>;
}

const validationRules = yup.object({
    name: yup.string().required('Name is required').test(firstUpperCase()),
    dateOfBirth: yup.date().required('Date of Birth is required').test(noFutureDate())
})