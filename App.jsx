import React, { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);


  const handleSearch = () => {
    const result = users.filter((u) =>
      (u?.name || "").toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(result);
    setSelectedUser(null);
    setCurrentPage(1);
  };


  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };


  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "30px",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        alignItems:'center'
      }}
    >

      <div style={{ flex: "1 1 60%", minWidth: "300px" }}>
        <h2>User List</h2>


        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              flex: "1",
              minWidth: "200px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />

          <button
            onClick={handleSearch}
            style={{
              padding: "10px 15px",
              backgroundColor: "white",
              color: "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              minWidth: "100px",
            }}
          >
            Search
          </button>
        </div>



        <>
          <div style={{
            width: "100%",
            overflow: 'auto',
            minHeight: 250
          }}>
            <table
              cellPadding="10"
              width="100%"
              style={{
                borderCollapse: "collapse",
                tableLayout:'fixed',
                width: "100%",
                border: "1px solid #ddd",
              }}
            >
              <thead>
                <tr style={{ textAlign: "left" }}>
                  <th style={{width:'10%', padding:10}}>ID</th>
                  <th style={{width:'30%', padding:10}}>Name</th>
                  <th style={{width:'30%', padding:10}}>UserName</th>
                  <th style={{width:'30%', padding:10}}>email</th>
                  <th style={{width:'30%', padding:10}}>Address</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((item) => (
                  <tr key={item.id}>
                    <td style={{padding:10, textAlign:'center'}}>{item.id}</td>
                    <td style={{ cursor: 'pointer', padding:10, textAlign:'center'}}
                      onClick={() => setSelectedUser(item)}>
                      {item.name}
                    </td>
                    <td style={{padding:10, textAlign:'center'}}>{item.username}</td>
                    <td style={{padding:10, textAlign:'center'}}>{item.email}</td>
                    <td style={{padding:10, textAlign:'center'}}>{item.address?.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>


            <div
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  style={{
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    backgroundColor:
                      currentPage === page ? "black" : "white",
                    color: currentPage === page ? "white" : "black",
                    cursor: "pointer",
                  }}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </>

      </div>


      <div
        style={{
          flex: "1 1 35%",
          minWidth: "300px",
        }}
      >
        {selectedUser && (
          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <h3>User Details</h3>
            <p>
              <b>Name:</b> {selectedUser.name}
            </p>
            <p>
              <b>Email:</b> {selectedUser.email}
            </p>
            <p>
              <b>Phone:</b> {selectedUser.phone}
            </p>
            <p>
              <b>Website:</b> {selectedUser.website}
            </p>
            <p>
              <b>Company:</b> {selectedUser.company?.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;