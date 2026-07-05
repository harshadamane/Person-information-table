const UserData = ({ users}) => {
 return ( 
    <>
    {
        users.map((CurrUSer) => {
            const { id, name, email , address } = CurrUSer;
            const { street,city, zipcode } = CurrUSer.address;
            return (
                <tr>
                    <td>{id}</td>
                    <td>{name}</td>
                    <td>{email}</td>
                    <td>{street},{city},{""}{zipcode}</td>
                </tr>
            )

        })
        
    }
  </>
 ) 
   
}

export default UserData;