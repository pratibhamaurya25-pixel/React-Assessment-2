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

    <ul>
    {filteredUsers.map(item => (
      <li key = {item.id}>{item.name}</li>
    ))}
    </ul>

    </>
  )
}

export default App