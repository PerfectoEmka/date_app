import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AddApartPage = () => {
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSave = async () => {
    if (body.trim().length < 5) {
      alert("Заполните адрес корректно!");
      return;
    }

    console.log("Сохранено:", body);
    alert("Адрес успешно добавлен!");
    navigate("/");
  };

  return (
    <div>
      <button 
        className="main-btn"
        onClick={() => navigate("/")}
      >  ← Назад </button>

      <h2>Добавление адреса квартиры</h2>
      
      <div className="container_apart">
        <label className="address">
          Введите полный адрес: 
          <input 
            type="text" 
            placeholder="ул. Пушкина, д. 10" 
            className="address_input" 
            value={body} 
            onChange={(e) => setBody(e.target.value)}
          />
        </label>
        
        <button 
          className="address_btn" 
          onClick={handleSave}> Сохранить адрес </button>
      </div>
    </div>
  );
};

export default AddApartPage;