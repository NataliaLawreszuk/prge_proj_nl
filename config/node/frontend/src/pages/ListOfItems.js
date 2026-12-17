import React, {useEffect, useState} from 'react';
import OutlinedCard from '../components/UserCard.js';

function ListOfItems(props) {

    const [users, setUsers] = useState([]);
    useEffect(()=>{
            fetch('http://localhost:10004/app/users_db')
                .then(res => res.json())
                .then(data => {
                    // console.log(users);
                    // console.log(data);
                    setUsers(data);
                })
        },[])

    return (
        <div className='ListOfItems'>
            <h1 className='listOfItems__title'>Lista użytkowników</h1>
            <div className='listOfItems__listbox'>
                {/*{users?.map(user =>*/}
                {/*    <div className='listOfItems__user' key={user.id}>*/}
                {/*        Name: {user.name}, Posts: {user.posts}, Location: {user.location}*/}
                {/*    </div>)}*/}
                {users.map(user => <OutlinedCard
                    key={user.id}
                    id={user.id}
                    name={user.name}
                    location={user.location}
                    posts={user.posts}
                    />)}
            </div>
        </div>
    );
}

export default ListOfItems;