import React from 'react'
import Contact from './Contact'

const Contactcontainer = ({ contacts, deleteContact }) => {


  return (
    <div className='w-2/3 h-full bg-gray-700 py-5 px-15 rounded-xl overflow-auto flex flex-col gap-2'>
      {contacts.map(function(elem, idx){
          return <Contact name={elem.name} url={elem.url} number={elem.number} key={idx} id={elem.id} deleteContact={deleteContact}/>
})}
    </div>
  )
}

export default Contactcontainer
