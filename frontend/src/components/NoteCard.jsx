import { formatDate } from "../utils/formateDate";
import { Link } from "react-router";

const NoteCard = ({ note, onDelete, deletingId }) => {
    return (
        <div className="card note-card mt-5" style={{ width: "18rem" }}>
            <div className="card-body">
                <h5 className="card-title mt-1">{note.title}</h5>
                <p className="card-text">{note.content}</p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                    <small className="text-muted">{formatDate(note.createdAt)}</small>
                    <div className="dropdown">
                        <button
                            className="btn p-0 border-0 shadow-none"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label="Note options"
                        >
                            <i className="bi bi-three-dots"></i>
                        </button>

                        <ul className="dropdown-menu dropdown-menu-end ">
                            <li><Link className="dropdown-item" to={`/notes/${note._id}`}>
                                <i className="bi bi-eye me-2"></i>
                                View
                            </Link>
                            </li>
                            <li><button className="dropdown-item" type="button">
                                <i className="bi bi-pencil me-2"></i>
                                Edit
                            </button>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li><button className="dropdown-item text-danger" type="button"
                                onClick={() => onDelete(note._id)}
                                disabled={deletingId !== null}>
                                <i className="bi bi-trash me-2"></i>
                                {deletingId === note._id
                                    ? "Deleting..."
                                    : "Delete"}
                            </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoteCard;



