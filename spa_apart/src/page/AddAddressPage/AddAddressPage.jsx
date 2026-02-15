import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AddApartPage = () => {
  const [address, setAddress] = useState("");
  const [houseNum, setHouseNum] = useState("");
  const [square, setSquare] = useState("");
  
  const navigate = useNavigate();

  const handleNext = () => {
    if (address.trim().length < 3 || !houseNum || !square) {
      alert("Заполните все поля корректно!");
      return;
    }

    const tempData = { address, house_num: houseNum, square };
    localStorage.setItem("temp_apart", JSON.stringify(tempData));

    navigate("/add_description_apart");
  };

  return (
    <div>
      <button 
        className="main-btn"
        onClick={() => navigate("/")}> ← Назад </button>

      <h2>Добавление адреса квартиры</h2>
      
      <div className="container_apart">
        <label className="address">
          Введите данные: 
          <input 
            type="text" 
            placeholder=" адрес " 
            className="address_input" 
            value={address} 
            onChange={(e) => setAddress(e.target.value)}
          />
          <input 
            type="text" 
            placeholder=" номер дома " 
            className="address_input" 
            value={houseNum} 
            onChange={(e) => setHouseNum(e.target.value)}
          />
          <input 
            type="number" 
            placeholder="площадь квартиры (в м²) " 
            className="address_input" 
            value={square} 
            onChange={(e) => setSquare(e.target.value)}
          />
        </label>
        
        <button 
          className="address_btn" 
          onClick={handleNext}> Добавить и продолжить </button>
      </div>
    </div>
  );
};

export default AddApartPage;