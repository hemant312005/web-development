const Information = () => {
  return (
    <>
    <div className="border-2 p-2">
        <p>GET   :fetch the data </p>
        <p>POST  :create the data</p>
        <p>PUT   :update the data</p>
        <p>PATCH :partially update the data</p>
        <p>DELETE:Delete the data</p>
    </div>
    <div className='border-2 p-2'>
        <p>200 – OK: Request successful.</p>
        <p>201 – Created: New resource successfully created.</p>
        <p>400 – Bad Request: Invalid request sent by client.</p>
        <p>401 – Unauthorized: Authentication required.</p>
        <p>404 – Not Found: Requested resource does not exist.</p>
        <p>500 – Internal Server Error: Unexpected server-side error.</p>
    </div>
    </>
  )
}

export default Information