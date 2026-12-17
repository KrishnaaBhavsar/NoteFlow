import { Link } from "react-router";
import { useState } from "react";
import NoteForm from "../components/NoteForm";
import { createNote } from "../services/noteService"
import { useNavigate } from "react-router";

const CreateNote = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading,setLoading] = useState(false);

    // console.log("Title:", title);
    // console.log("Content:", content);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(loading) return;
        setError("");
        //form validation 

        if(!title?.trim()){
            setError("title is required");
            return;
        }

        if (!content?.trim()) {
        setError("Content is required.");
        return;
        }


        setLoading(true);

        const newNote = {
            title: title.trim(),
            content: content.trim()
        };

        try {
            await createNote(newNote);
            // setTitle("");
            // setContent("");
            navigate("/");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to create a note please try again");
        }finally{
            setLoading(false);
        }
    };



    return (
        <main className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card rounded-3">
                        <div className="card-body p-4">

                            <Link
                                to="/"
                                className="text-dark text-decoration-none"
                            >
                                <i className="bi bi-arrow-left me-2"></i>
                                Back
                            </Link>

                            <h3 className="mt-4 mb-3">
                                Create a New Note
                            </h3>

                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}

                            <NoteForm 
                                title={title}
                                setTitle={setTitle}
                                content={content}
                                setContent={setContent}
                                onSubmit={handleSubmit}
                                loading={loading} />

                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CreateNote;