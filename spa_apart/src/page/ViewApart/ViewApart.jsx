import { useNavigate } from "react-router-dom";

const ViewApart = () => {
    const navigate = useNavigate();
    const data = JSON.parse(localStorage.getItem("view_apart_data"));

    if (!data) return <h2>Данные не найдены</h2>;
    
    return (
    <div className="container">
      <h2 className="main-text">Информация о квартире</h2>
      <div className="about-text">
        <p>Адрес: {data.address}</p>
        <p>Дом: {data.house_num}</p>
        <p>Площадь: {data.square} м²</p>
        <p>Описание: {data.description}</p>
      </div>
      <button className="main-btn" onClick={() => navigate("/")}> ← На главную</button>
    </div>
  );
}

export default ViewApart;