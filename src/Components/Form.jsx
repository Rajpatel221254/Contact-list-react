import React, { useState } from "react";

const Form = ({ addContact }) => {
  const [name, setName] = useState("");
 const [number, setNumber] = useState();
 const [url, setUrl] = useState('');

  let nameHandler = (e) => {
    setName(e.target.value);
  };

  let numberHandler = (e) => {
    setNumber(e.target.value);
  };

  let urlHandler = (e) => {
    setUrl(e.target.value);
  };

  function submitHandler(e){
   e.preventDefault();

    addContact({
        id: Date.now(),
        name,
        number,
        url
    });

    setName('')
    setNumber('')
    setUrl('')
  }


  return (
    <div className="flex flex-col w-1/3 items-center">
      <form onSubmit={(e)=>{ submitHandler(e) }} className="p-5 flex flex-col gap-3 bg-gray-700 rounded-xl justify-center w-fit">
        <div className="flex flex-col gap-3">
          <input
            className="text-xl outline-0 border border-white-200 rounded-xl px-3 py-2"
            required
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => {
              nameHandler(e);
            }}
          />
          <input
            className="text-xl outline-0 border border-white-200 rounded-xl px-3 py-2"
            required
            type="number"
            value={number}
            placeholder="Enter Number"
            onChange={(e) => {
              numberHandler(e);
            }}
          />
          <input
            className="text-xl outline-0 border border-white-200 rounded-xl px-3 py-2"
            type="text"
            value={url}
            placeholder="Enter Url of image"
            onChange={(e) => {
              urlHandler(e);
            }}
          />
        </div>
        <button className="px-3 py-2 bg-emerald-600 rounded-xl active:scale-[0.97] text-xl font-bold"> 
          Create Contact
        </button>
      </form>
    </div>
  );
};

export default Form;
