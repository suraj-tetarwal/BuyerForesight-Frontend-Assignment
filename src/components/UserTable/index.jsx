import { useNavigate } from "react-router-dom"
import "./index.css"

const UserTable = (props) => {
  const { users } = props

  const navigate = useNavigate()

  const handleRowClick = (id) => {
    const url = `/users/${id}`
    navigate(url)
  }

  if (!users || users.length === 0) {
    return (
      <div className="no-data-container">
        <p className="no-data-text">No users found</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead className="table-head">
          <tr className="table-row header-row">
            <th className="table-header">Name</th>
            <th className="table-header">Email</th>
            <th className="table-header">Phone</th>
            <th className="table-header">Company</th>
          </tr>
        </thead>

        <tbody className="table-body">
          {users.map((user) => (
            <tr
              key={user.id}
              className="table-row body-row"
              onClick={() => handleRowClick(user.id)}
            >
              <td className="table-cell">{user.name}</td>
              <td className="table-cell">{user.email}</td>
              <td className="table-cell">{user.phone}</td>
              <td className="table-cell">
                {user.company?.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable