import { Link } from "react-router";

const NoteForm = () => {
    return (
        <form>
            <div className="mb-4">
                <input
                    type="text"
                    className="form-control shadow-none"
                    placeholder="Note Title"
                    aria-label="Note title"
                    required
                />
            </div>

            <div className="mb-3">
                <textarea
                    className="form-control shadow-none"
                    placeholder="Note Content..."
                    aria-label="Note content"
                    rows="4"
                    required
                />
            </div>

            <div className="d-flex justify-content-end gap-2">

                <Link to="/" className="btn btn-light">
                    Cancel
                </Link>

                <button type="submit" className="btn btn-primary">
                    Save Note
                </button>

            </div>
        </form>
    );
};

export default NoteForm;