import NoteCard from "./NoteCard";

const NotesList = ({ notes,onDelete,deletingId }) => {
    return (
        <div className="row">
            {notes.map((note) => (
                <div className="col-md-4" key={note._id}>
                    <NoteCard note={note}
                              onDelete={onDelete}
                              deletingId={deletingId} />
                </div>
            ))}
        </div>
    );
};

export default NotesList;