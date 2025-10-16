// UserComponent.tsx
import useFetch from "./useFetch";

type User = {
  id: number;
  name: string;
  email: string;
};

function UserComponent() {
  const { data, loading, error } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  );
}


export default UserComponent;