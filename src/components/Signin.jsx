import axios from "axios"
import { useState } from "react"
import { Link,useNavigate } from "react-router-dom"
const Signin =() => {
    let navigate = useNavigate();
    // declare the states 
    const [email , setEmail] =useState ("")
    const [password , setPassword] = useState ("")
    // 3states for posting data 
    const[loading,setLoading]=useState("")
    const[success,setSuccess]=useState("")
    const[error,setError]=useState("")

    // function to signin 
    const handlesubmit = async (e) => {
        e.preventDefault ()
        setLoading("please wait...")
        // create an empty digital envelope to store user inputs
        const formdata = new FormData()
        formdata.append("email",email)
        formdata.append("password",password)

        try {
           const response = await axios.post ("http://presley003.alwaysdata.net/api/signin",formdata) 
           setSuccess(response.data.message)
           setLoading("")
        //    redirect user to get products page 
        //NB; upon login successful
        if(response.data.user){
            // it means login successful
            navigate ("/")
        }

        } catch (error) {
            setError(error.message)
            setLoading("")
        }
    }

    return (
        <div className=" row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-2">
                <h1>Sign in</h1>
                {/* bind the states  */}
                <h6 className="text-warning">{loading}</h6>
                <h6 className="text-success">{success}</h6>
                <h6 className="text-danger">{error}</h6>
                <form action=""  onSubmit={handlesubmit}>
                    <input type="email" className="form-control" placeholder="email"  onChange={(e)=>setEmail(e.target.value)}/> <br />
                    <input type="password" className="form-control" placeholder="password" onChange={(e)=>setPassword(e.target.value)} /> <br />
                    <input type="submit" value= "Signin" className="btn btn-primary w-100" />
                    <p>Don't have an account <Link to="/signup" >Sign up</Link></p>
                </form>
            </div>
        </div>
    )
}

export default Signin