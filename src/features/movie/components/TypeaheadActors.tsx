import { Typeahead } from "react-bootstrap-typeahead"
import type ActorMovie from "../models/ActorMovie";
import type { Option } from "react-bootstrap-typeahead/types/types";
import { useState } from "react";

export default function TypeaheadActors(props: TypeaheadActorsProps) {

    const actors: ActorMovie[] = [
        { id: 1, name: "Robert Downey Jr.", character: "Iron", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Robert_Downey_Jr_2014_Comic_Con_%28cropped%29.jpg/330px-Robert_Downey_Jr_2014_Comic_Con_%28cropped%29.jpg" },
        { id: 2, name: "Chris Evans", character: "Captain America", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/ChrisEvans2023.jpg/330px-ChrisEvans2023.jpg" },
        { id: 3, name: "Scarlett Johansson", character: "Black Widow", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Scarlett_Johansson-8588.jpg/500px-Scarlett_Johansson-8588.jpg" },
        { id: 4, name: "Tom Holland", character: "Spider-Man", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg/960px-Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg?20250628190814" },
        { id: 5, name: "Chris Hemsworth", character: "Thor", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Chris_Hemsworth_by_Gage_Skidmore_3.jpg/330px-Chris_Hemsworth_by_Gage_Skidmore_3.jpg" }
    ];

    const selectedActors: ActorMovie[] = [];

    const [elementDragged, setElementDragged] = useState<ActorMovie | undefined>(undefined);

    const dragStart = (actor: ActorMovie) => {
        setElementDragged(actor);
    }

    const dragOver = (actor: ActorMovie) => {
        if (!elementDragged || actor.id === elementDragged.id) {
            return;
        }

        const actors = [...props.actors];
        const indexFrom = actors.findIndex(x => x.id === elementDragged.id);
        const indexTo = actors.findIndex(x => x.id === actor.id);

        if (indexFrom !== -1 && indexTo !== -1) {
            [actors[indexFrom], actors[indexTo]] = [actors[indexTo], actors[indexFrom]];
            props.onAdd(actors)
        }
    }

    return (
        <>
            <label htmlFor="">Actors</label>
            <Typeahead
                id="typeahead"
                onChange={(actors: Option[]) => {
                    const selectedActor = actors[0] as ActorMovie;
                    if (props.actors.findIndex(ca => ca.id === selectedActor.id) === -1) {
                        selectedActor.character = '';
                        props.onAdd([...props.actors, selectedActor]);
                    }
                }}
                options={actors}
                labelKey={(option: Option) => {
                    const actor = option as ActorMovie;
                    return actor.name
                }}

                filterBy={['name']}
                placeholder="Search for an actor..."
                minLength={2}
                selected={selectedActors}
                flip={true}
                renderMenuItemChildren={(option: Option) => {
                    const actor = option as ActorMovie;

                    return (
                        <>
                            <img src={actor.image} alt="actor image"
                                style={{
                                    height: '64px',
                                    marginRight: '10px',
                                    width: '64px',

                                }}
                            />
                            <span>{actor.name}</span>
                        </>
                    )
                }
                }
            />

            <ul className="list-group">
                {props.actors.map(actor =>
                    <li
                        draggable={true}
                        onDragStart={() => dragStart(actor)}
                        onDragOver={() => dragOver(actor)}
                        key={actor.id} className="list-group-item d-flex align-items-center">
                        <div style={{ width: '70px' }}>
                            <img src={actor.image} style={{ height: '60px' }} />
                        </div>

                        <div style={{ width: '150px', marginLeft: '1rem' }}>
                            {actor.name}
                        </div>

                        <div className="flex-grow-1 mx-3">
                            <input type="text" className="form-control"
                                placeholder="character"
                                value={actor.character}
                                onChange={e => props.onChangeCharacter(actor.id, e.currentTarget.value)}
                            />
                        </div>

                        <span role="button" className="badge text-bg-secondary"
                            onClick={() => { props.onRemove(actor) }}
                        >X</span>
                    </li>)}

            </ul>
        </>
    )

}

interface TypeaheadActorsProps {
    actors: ActorMovie[];
    onAdd(actors: ActorMovie[]): void;
    onChangeCharacter(id: number, character: string): void;
    onRemove(actor: ActorMovie): void;

}
