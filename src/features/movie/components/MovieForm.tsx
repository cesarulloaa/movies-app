import { useForm, type SubmitHandler } from "react-hook-form";
import type MovieCreation from "../models/MovieCreation.model";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import SelectImages from "../../../componentes/SelectImages";
import Button from "../../../componentes/Button";
import { NavLink } from "react-router-dom";
import MultipleSelector from "../../../componentes/MultipleSelector/MultipleSelector";
import type MultipleSelectorModel from "../../../componentes/MultipleSelector/MultipleSelector.model";
import { useState } from "react";
import type Genre from "../../genres/Models/Genre.model";
import type Theater from "../../theathers/models/Theater.model";
import TypeaheadActors from "./TypeaheadActors";
import type ActorMovie from "../models/ActorMovie";


export default function MovieForm(props: MovieFormProps) {

    const { register, handleSubmit, setValue, formState: { errors, isValid, isSubmitting } } =
        useForm<MovieCreation>({
            resolver: yupResolver(validationRules),
            mode: "onChange",
            defaultValues: props.model ?? { title: '' }
        });

    const actualPosterURL: string | undefined = typeof (props.model?.poster) === 'string' ? props.model?.poster : undefined;

    const mapped = (array: { id: number, name: string }[]): MultipleSelectorModel[] => {
        return array.map(item => {
            return { keyModel: item.id, description: item.name };
        });
    }

    const [genresSelected, setGenresSelected] = useState(mapped(props.genresSelected));
    const [genresNotSelected, setGenresNotSelected] = useState(mapped(props.genresNotSelected));

    const [theatersSelected, setTheatersSelected] = useState(mapped(props.theatersSelected ?? []));
    const [theatersNotSelected, setTheatersNotSelected] = useState(mapped(props.theatersNotSelected ?? []));

    const [actorsSelected, setActorsSelected] = useState(props.actorsSelected);


    const onSubmit: SubmitHandler<MovieCreation> = (data) => {
        data.genreIds = genresSelected.map(g => g.keyModel);
        data.theaterIds = theatersSelected.map(t => t.keyModel);
        props.onSubmit(data);
        data.actors = actorsSelected;
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input type="text" id="title" className="form-control" autoComplete="off" {...register('title')} />
                    {errors.title && <p className="error">{errors.title.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="releaseDate">Release date</label>
                    <input type="date" id="releaseDate" className="form-control" autoComplete="off" {...register('releaseDate')} />
                    {errors.releaseDate && <p className="error">{errors.releaseDate.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="trailer">Trailer</label>
                    <input type="date" id="trailer" className="form-control" autoComplete="off" {...register('trailer')} />
                    {/* {errors.trailer && <p className="error">{errors.trailer.message}</p>} */}
                </div>

                <SelectImages label="poster" imageUrl={actualPosterURL} imageSelected={poster => setValue('poster', poster)} />


                <div className="form-group">
                    <label htmlFor="">Genres</label>
                    <MultipleSelector selected={genresSelected} notSelected={genresNotSelected} onChange={(selected, notSelected) => {
                        setGenresSelected(selected);
                        setGenresNotSelected(notSelected);

                    }} />
                </div>

                <div className="form-group">
                    <label htmlFor="">Theaters</label>
                    <MultipleSelector selected={theatersSelected} notSelected={theatersNotSelected} onChange={(selected, notSelected) => {
                        setTheatersSelected(selected);
                        setTheatersNotSelected(notSelected);

                    }} />
                </div>

                <div className="form-group">
                    <TypeaheadActors
                        actors={actorsSelected}
                        onAdd={actors => {
                            setActorsSelected(actors);
                            setValue('actors', actors);
                        }}
                        onRemove={actor => { const actors = actorsSelected.filter(x => x.id !== actor.id); setActorsSelected(actors); }}

                        onChangeCharacter={(id, character) => {
                            const index = actorsSelected.findIndex(x => x.id == id)

                            const actors = [...actorsSelected];
                            actors[index].character = character;
                            setActorsSelected(actors);
                        }}
                    />


                </div>

                <div className="mt-2">
                    <Button type="submit" className="btn btn-primary" disabled={!isValid || isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send'}
                    </Button>
                    <NavLink className="btn btn-secondary ms-2" to={"/"}>Cancel</NavLink>
                </div>

            </form>
        </>
    )
}

interface MovieFormProps {
    model?: MovieCreation;
    onSubmit: SubmitHandler<MovieCreation>;
    genresSelected: Genre[];
    genresNotSelected: Genre[];
    theatersSelected: Theater[];
    theatersNotSelected: Theater[];
    actorsSelected: ActorMovie[];
}

const validationRules = yup.object({
    title: yup.string().required('Title is required'),
    releaseDate: yup.string().required('Release date is required'),
})