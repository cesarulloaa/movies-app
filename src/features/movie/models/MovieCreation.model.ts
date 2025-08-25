import type ActorMovie from "./ActorMovie";

export default interface MovieCreation {
  title: string;
  releaseDate: string;
  trailer?: string;
  poster?: File | string;
  genreIds?: number[];
  theaterIds?: number[];
  actors?: ActorMovie[];

}
