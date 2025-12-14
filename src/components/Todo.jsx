import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";

const Todo = () => {
  const apiUrl = "https://jsonplaceholder.typicode.com/todos";

  const [todo, setTodo] = useState([]);

  // Fetch all todos
  const getAllTodo = async () => {
    try {
      let response = await fetch(apiUrl);
      response = await response.json();
      console.log(response);
      setTodo(response);
    } catch (error) {
      console.log(error);
    }
  };

  // Runs once on component load
  useEffect(() => {
    getAllTodo();
  }, []);

  // Show selected todo
  const showTodo = async (id) => {
    console.log(id);

    let response = await fetch(apiUrl + "/" + id);
    response = await response.json();

    alert(
      "ID : " +
        response.id +
        "\nUser ID : " +
        response.userId +
        "\nTitle : " +
        response.title +
        "\nCompleted : " +
        response.completed
    );
  };

  // Columns for DataTable
  const columns = [
    {
      name: "#",
      cell: (row) => (
        <input type="radio" name="r1" onChange={() => showTodo(row.id)} />
      ),
    },
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "User ID",
      selector: (row) => row.userId,
      sortable: true,
    },
    {
      name: "Title",
      selector: (row) => row.title,
      sortable: true,
    },
    {
      name: "Completed",
      selector: (row) => (row.completed ? "Yes" : "No"),
      sortable: true,
    },
  ];

  // Search
  const [filterText, setFilterText] = useState("");

  const handleChange = (e) => {
    let searchedData = e.target.value;
    setFilterText(searchedData);

    let searchedValues = todo.filter((t) =>
      t.title.toLowerCase().includes(searchedData.toLowerCase())
    );

    setTodo(searchedValues);
  };

  return (
    <div className="container">
      <header className="modal-header">
        <h2>Showing All Todo</h2>
      </header>

      <input
        type="text"
        placeholder="Search by title..."
        className="form-control"
        onChange={handleChange}
      />

      {todo.length !== 0 && (
        <DataTable
          columns={columns}
          data={todo}
          pagination
          striped
          highlightOnHover
          paginationPerPage={5}
          paginationRowsPerPageOptions={[5, 10]}
        />
      )}
    </div>
  );
};

export default Todo;
