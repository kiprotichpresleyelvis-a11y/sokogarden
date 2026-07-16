import axios from "axios"
import { useState } from "react"

const Addproduct = () => {
    // declare the states here 
    const [productname , setProductName] = useState ("")
    const [productcategory , setProductCategory ] = useState("")
    const [productdescription , setProductDescription ] = useState("")
    const [productcost , setProductCost ] = useState("")
    const [productphoto , setProductPhoto ] = useState("")

    // 3states for posting data 
    const [loading,setLoading] = useState("")
    const [success,setSuccess] = useState("")
    const [error,setError] = useState("")
    
    // function to handle submit
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading(" Please wait...")
        // create an empty digital envelop to store user inputs 
        const formdata = new FormData()
        formdata.append("product_name" , productname)
        formdata.append("product_category" , productcategory)
        formdata.append("product_description" , productdescription)
        formdata.append("product_cost" , productcost)
        formdata.append("product_photo" , productphoto)

        try {
            const response = await axios.post("https://presley003.alwaysdata.net/api/addproduct",formdata)
            setSuccess(response.data.message)
            setLoading("")
            
        } catch (error) {
            setError("Something went wrong")
            setLoading("")
        }
    }
    return(
        <div className="row  justify-content-center mt-4">
            <div className="col-md-6 card shadow p-2" >
            <form action="" onSubmit={handlesubmit}>
                <h3>Upload products</h3>
                {/* bind the states here  */}
                <h6 className="text-warning">{loading}</h6>
                <h6 className="text-success">{success}</h6>
                <h6 className="text-danger">{error}</h6>

                <input type="text" className="form-control" placeholder="Enter product name" required   onChange={(e)=>setProductName (e.target.value)}/> <br />
                <input type="text" className="form-control" placeholder="Enter product category" required  onChange={(e)=>setProductCategory (e.target.value)} /><br />
                <textarea placeholder="Describe your Product" class="form-control" required  onChange={(e)=>setProductDescription (e.target.value)}></textarea><br />
                <input type="number" className="form-control" placeholder="Enter product cost" required  onChange={(e)=>setProductCost (e.target.value)}/> <br />
                <h6><b>Browse/Upload Product image</b></h6>
                <input type="file" className="form-control" required  accept="image/*" onChange={(e)=> setProductPhoto(e.target.files [0])}  /> <br />

                <input type="submit" value="Upload product" className="btn btn-primary" />

            </form>

            </div>
        </div>
    )
}

export default Addproduct