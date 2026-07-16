import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"
const Signup =() => {
    // declare the states here 
    const [username , setUsername] = useState ("")
    const [email , setEmail] =useState ("")
    const [password , setPassword] = useState ("")
    const [phone , setPhone] = useState ("")

    // 3states for posting data 
    const [loading,setLoading] = useState("")
    const [success,setSuccess] = useState("")
    const [error,setError] = useState("")

    // function to signup 
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading(" Please wait...")
        // create an empty digital envelop to store user inputs 
        const formdata = new FormData()
        formdata.append("username", username)
        formdata.append("email",email)
        formdata.append("password",password)
        formdata.append("phone",phone)
        try {
            const response = await axios.post("http://presley003.alwaysdata.net/api/signup",formdata)
            setSuccess(response.data.message)
            setLoading("")
            
        } catch (error) {
            setError("Something went wrong")
            setLoading("")
        }
    }

    
    return (
        <div className="row  justify-content-center mt-4">
            <div className="col-md-6 card shadow p-2">
                <h1 className="text-success">Signup</h1>
                {/* bind the states here */}
                <h6 className="text-warning">{loading}</h6>
                <h6 className="text-success">{success}</h6>
                <h6 className="text-danger">{error}</h6>
                <form action=""  onSubmit={handlesubmit}>
                    <input type="text" className="form-control"  placeholder="Enter username" onChange={(e)=>setUsername(e.target.value)}/> <br />
                    <input type="email" className="form-control" placeholder="Enter email" onChange={(e)=>setEmail(e.target.value)}/> <br />
                    <input type="password" className="form-control" placeholder="Enter password" onChange={(e)=>setPassword(e.target.value)} /> <br />
                    <input type="number" className="form-control" placeholder="Enter phone" onChange={(e)=>setPhone(e.target.value)}/> <br />
                    <input type="submit" value="signup" className="btn btn-primary w-100" /><br />

                    <p> already have an account <Link to="/signin">Signin</Link></p>

                </form>
            </div>
        </div>
    )
}

export default Signup