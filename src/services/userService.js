export const getUsers = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")

        if (response.ok) {
            const data = await response.json()

            return data || []
        } else {
            const error = new Error("Failed to fetch users")
            throw error
        }
    } catch(error) {
        console.error("Error fetch users", error)
        throw error
    }
}

export const getUserById = async id => {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        if (response.ok) {
            const data = await response.json()

            return data
        } else {
            const error = new Error("Failed to fetch user")
            throw error
        }
    } catch(error) {
        console.error("Error fetch user", error)
        throw error
    }
}