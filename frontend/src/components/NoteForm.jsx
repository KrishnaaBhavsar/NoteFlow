import { Link } from "react-router";

const NoteForm = ({ title, setTitle, content, setContent, onSubmit, loading }) => {
    return (
        <form onSubmit={onSubmit}>
            <div className="mb-4">
                <input
                    type="text"
                    className="form-control shadow-none"
                    placeholder="Note Title"
                    aria-label="Note title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <textarea
                    className="form-control shadow-none"
                    placeholder="Note Content..."
                    aria-label="Note content"
                    rows="4"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
            </div>

            <div className="d-flex justify-content-end gap-2">

                <Link to="/" className="btn btn-light">
                    Cancel
                </Link>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading && (
                        <span
                            className="spinner-border spinner-border-sm me-2"
                            aria-hidden="true"
                        ></span>
                    )}
                    {loading ? "Saving..." : "Save Note"}
                </button>

            </div>
        </form>
    );
};

export default NoteForm;