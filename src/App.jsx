import {useEffect, useState} from 'react'

function App() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedsearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(()=>{
    const timer = setTimeout(()=>{
      console.log("debounced:", search)
      setDebouncedsearch(search);
    }, 1000)

    return ()=> clearTimeout(timer);
  },[search])


  useEffect(()=>{
    async function getUsers(){
      try{
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users")

        if(!res.ok) throw new Error("Error")
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }
    getUsers();
  },[debouncedSearch])

  const filteredUsers = users.filter(item => 
    item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
)


  if(loading) return <p>loading...</p>
  if(error) return <p>something is wrong...</p>


  return (
    <>
     <h1>Search Application</h1>

     <input
     type = "text"
     value = {search}
     placeholder='type something...'
     onChange = {(e) => setSearch(e.target.value)}
     />

     <p>{search}</p>

    <div>
    {filteredUsers.map(item => (
      <div style={{border: "2px black solid" , margin: "20px", padding:"30px", width:"30vh"}}>
      <p key = {item.id}>Name: {item.name}</p>
      <p key = {item.id}>Email: {item.email}</p>
      <p key = {item.id}> Address: {item.address.city}</p>
    </div>
    ))}
    </div>
</>
    
  )
}

export default App