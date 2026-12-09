function Userstats({users}) {

    const allUsers = users.length;
    const users20 = users.filter((user) => user.age === 20)
    const users22 = users.filter((user) => user.age === 22)
    //console.log(users20)
     

    return (
        <>
            <div>All Users : {allUsers}</div>
            <div>22 years old {users20.length} Users</div>
            <div>20 years old {users22.length} Users</div>
        </>
    )
}

export default Userstats