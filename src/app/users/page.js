async function getUsers() {
    let data = await fetch("https://dummyjson.com/users");
    data = await data.json();
    return data.users; 
}

export default async function Page() {
    let users = await getUsers();
    console.log(users);
    return (
        <div>
            <h1>User Name List</h1>
            {
                users.map((item) => (
                    <div key={item.id}>
                        <h2>User name {item.firstName}</h2>
                    </div>
                ))
            }
        </div>
    )
}
