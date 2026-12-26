import { useState, useEffect } from "react";
import NotesList from "../components/NotesList";
import { getallNotes, deleteNote } from "../services/noteService";

const Home = ({ search }) => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [deletingId, setDeletingId] = useState(null);
    const [deleteError, setDeleteError] = useState("");

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const data = await getallNotes();
                setNotes(data);
            } catch (error) {
                console.error(error);
                setError("Unable to load notes. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchNotes();

    }, []);

    const handleDelete = async (id) => {
        if (deletingId !== null) return;

        const confirmed = window.confirm("Are you sure you want to delete this note ?");

        if (!confirmed) return;

        setDeleteError("");
        setDeletingId(id);

        try {
            await deleteNote(id);

            setNotes(prevNotes =>
                prevNotes.filter(note => note._id !== id)
            );
        } catch (error) {
            setDeleteError(
                error.response?.data?.message ||
                "Unable to delete note. Please try again."
            );
        } finally {
            setDeletingId(null);
        }
    }



    const query = search.trim().toLowerCase();

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
    );

    if (loading) {
        return (
            <div className="text-center mt-5" role="status">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2">Loading notes...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            </div>
        );
    }

    if (notes.length === 0) {
        return (
            <div className="text-center mt-5">
                <i className="bi bi-journal fs-1"></i>
                <h4>No notes yet</h4>
                <p>Create your first note to get started.</p>
            </div>
        );
    }

    if (filteredNotes.length === 0) {
        return (
            <div className="text-center mt-5">
                <i className="bi bi-search fs-1"></i>
                <h4>No matching notes</h4>
                <p className="text-muted">
                    Try searching with a different keyword.
                </p>
            </div>
        );
    }


    return (
        <>
            <main className="container">
                {
                    deleteError && (
                        <div className="alert alert-danger">
                            {deleteError}
                        </div>
                    )
                }
                <NotesList notes={filteredNotes}
                    onDelete={handleDelete}
                    deletingId={deletingId} />
            </main>
        </>
    );
};

export default Home;
{/* <button
    className="btn btn-primary mt-3"
    onClick={addTestNote}
    >
    Add Test Note
    </button> */}

// const [notes, setNotes] = useState([
//     {
//         _id: "1",
//         title: "Learn React",
//         content: "Understand components, props and state",
//         createdAt: "30 Nov 2026"
//     },
//     {
//         _id: "2",
//         title: "Learn Express",
//         content: "Understand routes and controllers",
//         createdAt: "28 Nov 2026"
//     },
//     {
//         _id: "3",
//         title: "Learn MongoDB",
//         content: "Understand schemas and models",
//         createdAt: "27 Nov 2026"
//     },
//     {
//         _id: "4",
//         title: "Learn javascript",
//         content: "arrays and objects ",
//         createdAt: "26 Nov 2026"
//     }
// ]);

// const addTestNote = () => {

//     const newNote = {
//         _id: uuidv4(),
//         title: "useState effect",
//         content: "Learning React State",
//         createdAt: "02 Dec 2026"
//     };

//     setNotes(prevNotes => [...prevNotes, newNote]);
// };