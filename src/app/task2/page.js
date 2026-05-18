import UsersList from '../components/UsersList'


export const metadata = {
  title: "Task2",
  description: "MyNexttask",
};

export default function Task2Page() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Task 2 Users</h1>

      <UsersList />
    </div>
  )
}