import { useEffect, useState } from "react"

import { getUsers } from "../../services/userService"

import UserTable from "../UserTable"
import SearchBar from "../SearchBar"
import SortControls from "../SortControls"

import "./index.css"

const Dashboard = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchText, setSearchText] = useState("")
    const [sortConfig, setSortConfig] = useState({
        field: "",
        direction: "",
    });

    useEffect(() => {
        const fetchUsers = async () => {
        try {
            const data = await getUsers()
            setUsers(data || [])
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
        }

        fetchUsers()
    }, [])

    const filteredUsers = users.filter((user) => {
        const term = searchText.toLowerCase()

        return (
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
        )
    })

    const sortedUsers = [...filteredUsers].sort((a, b) => {
        if (!sortConfig.field) return 0;

        let aValue;
        let bValue;

        if (sortConfig.field === "company") {
            aValue = a.company?.name || "";
            bValue = b.company?.name || "";
        } else {
            aValue = a.name;
            bValue = b.name;
        }

        if (sortConfig.direction === "asc") {
            return aValue.localeCompare(bValue);
        } else {
            return bValue.localeCompare(aValue);
        }
        });

    return (
        <div className="dashboard-page">
        <div className="dashboard-card">
            <h1 className="dashboard-title">User Directory</h1>

            <SearchBar
            searchText={searchText}
            setSearchText={setSearchText}
            />

            <SortControls
                sortConfig={sortConfig}
                setSortConfig={setSortConfig}
            />

            {loading ? (
            <div className="loading-container">
                <p className="loading-text">Loading users...</p>
            </div>
            ) : (
            <UserTable users={sortedUsers} />
            )}
        </div>
        </div>
    )
}

export default Dashboard