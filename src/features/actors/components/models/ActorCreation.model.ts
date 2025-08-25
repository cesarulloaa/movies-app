export default interface ActorCreation {
    name: string;
    dateOfBirth: Date;
    photo?: File | string; // Optional field for actor's photo
}