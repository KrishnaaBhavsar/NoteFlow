import { Link } from "react-router";
import {useState} from "react";
import NoteForm from "../components/NoteForm";

const CreateNote = () =>{
  const [title,setTitle] = useState("");
  const [content,setContent ]=useState("");
  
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

                            <NoteForm title={title} 
                                      setTitle={setTitle}
                                      content={content}
                                      setContent={setContent} />

                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CreateNote;