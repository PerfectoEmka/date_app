import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const InputMainPage = () => {
  const navigate = useNavigate();
  const [obj, set_obj] = useState({
    f_name: "",
    name: "",
    l_name: ""
  });

  console.log(obj);

  const on_change_fn = (e) => {
    const { name, value } = e.target;

    set_obj({ ...obj, [name]: value });
  };

  const send_data_fn = () => {
    navigate(`/input_other/${obj.name}/${obj.f_name}/${obj.l_name}`);
  };

  return (
    <div>
      <input type="text" onChange={on_change_fn} name="name" value={obj.name} />
      <input
        type="text"
        onChange={on_change_fn}
        name="f_name"
        value={obj.f_name}
      />
      <input
        type="text"
        onChange={on_change_fn}
        name="l_name"
        value={obj.l_name}
      />

      <button onClick={send_data_fn}>send</button>
    </div>
  );
};

export default InputMainPage;