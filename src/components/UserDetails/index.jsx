import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import { getUserById } from "../../services/userService"

import "./index.css"

const UserDetails = () => {
  const { id } = useParams()

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getUserById(id)
        setUser(data)
      } catch (error) {
        console.error(error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [id])

  if (loading) {
    return (
      <div className="details-page">
        <div className="details-card">
          <p className="details-loading">Loading user...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="details-page">
        <div className="details-card">
          <p className="details-error">User not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="details-page">
        <div className="details-card">
            <h2 className="details-title">{user.name}</h2>

            <div className="details-section">
                <p className="details-item">
                    <span className="label">Email:</span> {user.email}
                </p>
                <p className="details-item">
                    <span className="label">Phone:</span> {user.phone}
                </p>
                <p className="details-item">
                    <span className="label">Username:</span> {user.username}
                </p>
            </div>

            <div className="details-section">
                <p className="details-item">
                    <span className="label">Company:</span>{" "}
                    {user.company?.name}
                </p>
                <p className="details-item">
                    <span className="label">Catchphrase:</span> {user.company?.catchPhrase}
                </p>
                <p className="details-item">
                    <span className="label">Website:</span> {user.website}
                </p>
            </div>

            <div className="details-section">
                <p className="details-subtitle">Address</p>
                <p className="details-item">
                    {user.address?.street}, {user.address?.city}
                </p>
            </div>
        </div>
    </div>
  )
}

export default UserDetails