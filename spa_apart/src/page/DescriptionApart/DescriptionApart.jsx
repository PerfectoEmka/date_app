import { useNavigate } from "react-router-dom";
import { useState } from "react";

const DescriptionApart = () => {
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleFinish = () => {
    const prevData = JSON.parse(localStorage.getItem("temp_apart"));
    const finalData = { ...prevData, description };
    
    localStorage.setItem("view_apart_data", JSON.stringify(finalData));
    navigate("/view_apart");
  };

  return (
    <div className="desc_container">
      <h2>Описание квартиры</h2>
      <textarea
        className="address_input" 
        placeholder="Опишите вашу квартиру:" 
        value={description} 
        onChange={(e) => setDescription(e.target.value)} 
      />
      <button className="address_btn" onClick={handleFinish}>Добавить квартиру</button>
    </div>
  );
};

export default DescriptionApart;