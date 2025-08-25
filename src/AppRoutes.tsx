import { Route, Routes } from "react-router";
import LandingPage from "./features/home/components/LandingPage";
import GenresIndex from "./features/genres/components/GenresIndex";
import CreateGenre from "./features/genres/components/CreateGenre";
import EditGenre from "./features/genres/components/EditGenre";
import ActorsIdex from "./features/actors/components/ActorsIdex";
import CreateActor from "./features/actors/components/CreateActor";
import EditActor from "./features/actors/components/EditActor";
import TheathersIndex from "./features/theathers/components/TheathersIndex";
import CreateTheather from "./features/theathers/components/CreateTheather";
import EditTheater from "./features/theathers/components/EditTheater";
import CreateMovie from "./features/movie/components/CreateMovie";
import EditMovie from "./features/movie/components/EditMovie";
import RouteNotFound from "./componentes/RouteNotFound";
import FilterMovie from "./features/movie/components/FilterMovie";


export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/genres" element={<GenresIndex />} />
            <Route path="/genres/create" element={<CreateGenre />} />
            <Route path="/genres/edit/:id" element={<EditGenre />} />

            <Route path="/actors" element={<ActorsIdex />} />
            <Route path="/actors/create" element={<CreateActor />} />
            <Route path="/actors/edit/:id" element={<EditActor />} />

            <Route path="/theathers" element={<TheathersIndex />} />
            <Route path="/theathers/create" element={<CreateTheather />} />
            <Route path="/theathers/edit/:id" element={<EditTheater />} />

            <Route path="/movies/create" element={<CreateMovie />} />
            <Route path="/movies/edit/:id" element={<EditMovie />} />

            <Route path="*" element={<RouteNotFound />} />

            <Route path="/movies/filter" element={<FilterMovie />} /> 
        </Routes>
    )
}
