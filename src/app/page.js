
export default async function Home() {
  const res = await fetch("http://localhost:3000/api/hello", {
    cache: "no-store",
  });

  const result = await res.json();

  return (
    <>
      <h1 className="text-2xl font-bold">Home page</h1>

      <div className="mt-4 space-y-4">
        {
          result.data.map((user)=> (
            <div 
            key={user.email}
            className="p-4 border rounded-lg shadow text-black"
            >
              <h1>Name : {user.name}</h1>
              <h2>Age : {user.age}</h2>
              <h2>Email:  {user.email}</h2>
              {/* <p>ID : {Date.now()}</p> DONT DO THIS, AS THIS IS CLIENT COMPONENTS */}
              </div>
          ))
        }
      </div>
    </>
  );
}