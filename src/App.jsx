import React, { useState } from 'react'
import Form from './Components/Form'
import Contactcontainer from './Components/Contactcontainer'

const App = () => {

 const [contacts, setContacts] = useState([]);

   const addContact = (contact) => {
    setContacts((prev) => [...prev, contact]);
  };

  function deleteContact(id){
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div className='w-full h-screen bg-gray-800 flex p-5 text-white'>

      <Form addContact={addContact}/>
      <Contactcontainer  contacts={contacts} deleteContact={deleteContact}/>
    </div>
  )
}

export default App
