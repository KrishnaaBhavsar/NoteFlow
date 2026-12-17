import { Link } from "react-router";
import SearchBar from "./SearchBar";
const Navbar = ({search,setSearch}) => {
  return (
    <nav className="navbar navbar-light bg-light">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          <img
            src="/notebook.jpg"
            alt="Notebook"
            width="30"
            height="24"
            className="d-inline-block align-text-top me-2"
          />
          NoteFlow
        </Link>

        <div className="w-50 mx-3">
          <SearchBar 
          search={search}
          setSearch={setSearch}/>
        </div>

        <Link to="/notes/create" className="btn btn-primary">
          Add New Note
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;