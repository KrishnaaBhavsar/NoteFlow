import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { getNoteById } from "../services/noteService";
import { formatDate } from "../utils/formateDate";
const ViewNote = () => {
    const { id } = useParams();
    // console.log(id);

    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchNote = async () => {
            setLoading(true);
            setError("");
            setNote(null);

            try {
                const data = await getNoteById(id);
                setNote(data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch note."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchNote();
    }, [id]);


    // console.log(note);

    return (
        <main className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">

                    <Link
                        to="/"
                        className="text-decoration-none text-dark"
                    >
                        <i className="bi bi-arrow-left me-2"></i>
                        Back to Home
                    </Link>

                    {loading ? (

                        <div className="text-center mt-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                                <span className="visually-hidden">
                                    Loading...
                                </span>
                            </div>

                            <p className="mt-2">Loading note...</p>
                        </div>

                    ) : error ? (

                        <div className="alert alert-danger mt-3">
                            {error}
                        </div>

                    ) : !note ? (

                        <div className="alert alert-warning mt-3">
                            Note not found.
                        </div>

                    ) : (

                        <div className="card shadow-sm mt-3">
                            <div className="card-body p-4">

                                <h2 className="mb-3">
                                    {note.title}
                                </h2>

                                <div className="d-flex flex-wrap justify-content-between text-muted">
                                    <small>
                                        Created: {formatDate(note.createdAt)}
                                    </small>

                                    <small>
                                        Updated: {formatDate(note.updatedAt)}
                                    </small>
                                </div>

                                <hr />

                                <p style={{ whiteSpace: "pre-wrap" }}>
                                    {note.content}
                                </p>

                                <hr />

                                <div className="d-flex justify-content-end gap-2">
                                    <Link
                                        to={`/notes/${id}/edit`}
                                        className="btn btn-outline-primary"
                                    >
                                        <i className="bi bi-pencil me-2"></i>
                                        Edit Note
                                    </Link>

                                    <button className="btn btn-outline-danger">
                                        <i className="bi bi-trash me-2"></i>
                                        Delete
                                    </button>
                                </div>

                            </div>
                        </div>

                    )}

                </div>
            </div>
        </main>
    );
};

export default ViewNote;