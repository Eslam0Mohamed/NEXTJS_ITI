'use client'

import { useEffect, useState } from 'react'

export default function UsersList() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/task2/userstask')
      .then((res) => res.json())
      .then((data) => setUsers(data))
  }, [])

  return (
    <div style={styles.container}>
      {users.map((user) => (
        <div key={user.id} style={styles.card}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    marginTop: '20px',
  },

  card: {
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '20px',
    width: '250px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
}