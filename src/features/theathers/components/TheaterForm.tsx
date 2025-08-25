import { useForm, type SubmitHandler } from "react-hook-form";
import type TheaterCreation from "../models/TheaterCreation.model";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { firstUpperCase } from "../../../validations/Validations";
import { NavLink } from "react-router-dom";
import Button from "../../../componentes/Button";
import Mapa from "../../../componentes/Maps/Mapa";
import type Coordinate from "../../../componentes/Maps/Coordinate.model";



export default function TheaterForm(props: TheaterFormProps) {

    const { register, handleSubmit, setValue, formState: { errors, isValid, isSubmitting } }
        = useForm<TheaterCreation>({
            resolver: yupResolver(validationRules),
            mode: "onChange",
            defaultValues: props.model ?? { name: '' }
        });

    function transformCoordinates(): Coordinate[] | undefined {
        if (props.model) {
            const response: Coordinate = {
                latitude: props.model.latitude,
                longitude: props.model.longitude
            };

            return [response]
        }

        return undefined;

    }

    return (
        <>
            <form onSubmit={handleSubmit(props.onSubmit)}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" className="form-control" autoComplete="off" {...register('name')} />
                    {errors.name && <p className="error">{errors.name.message}</p>}
                </div>

                <div className="mt-4">
                    <Mapa
                        coordiinate={transformCoordinates()}
                        selectedPlace={coordinate => {
                            setValue('latitude', coordinate.latitude, {
                                shouldValidate: true,
                            });
                            setValue('longitude', coordinate.longitude, {
                                shouldValidate: true
                            });
                        }} />
                </div>

                <div className="mt-2">
                    <Button type="submit" disabled={!isValid || isSubmitting}>{isSubmitting ? 'Sending...' : 'Send'} </Button>
                    <NavLink className="btn btn-secondary ms-2" to={"/theathers"}>Cancel</NavLink>
                </div>
            </form>
        </>
    )
}

interface TheaterFormProps {
    model?: TheaterCreation;
    onSubmit: SubmitHandler<TheaterCreation>;
}

const validationRules = yup.object({
    name: yup.string().required('Name is required').test(firstUpperCase()),
    latitude: yup.number().required('Latitude is required'),
    longitude: yup.number().required('Longitude is required')
})