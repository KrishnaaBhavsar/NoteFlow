import NoteCard from "./NoteCard";

const NotesList = ({ notes }) => {
    return (
        <div className="row">
            {notes.map((note) => (
                <div className="col-md-4" key={note._id}>
                    <NoteCard note={note} />
                </div>
            ))}
        </div>
    );
};

export default NotesList;