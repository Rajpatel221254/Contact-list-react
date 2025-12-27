import React from "react";
import { Phone, Trash } from "lucide-react";

const Contact = (props) => {


  return (
    <div id={props.id} className="flex justify-between items-center border-2 border-gray-500 rounded-full p-5">
      <img
        className="w-20 h-20 rounded-full"
        src={props.url}
        alt=""
      />
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl">{props.name}</h3>
        <h4 className="text-xl">{props.number}</h4>
      </div>
      <div className="flex gap-4">
        <Phone className="cursor-pointer"/>
        <Trash className="cursor-pointer" onClick={() => props.deleteContact(props.id)}/>
      </div>
    </div>
  );
};

export default Contact;
