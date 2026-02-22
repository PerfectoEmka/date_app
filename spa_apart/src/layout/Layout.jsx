import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import "./style.css";

const Layout = () => {
  const [list_page, set_list_page] = useState([
    { id: 1, name: "Гланая страница" },
    { id: 2, name: "Страница о нас" },
    { id: 3, name: "Информация" },
  ]);
  return (
    <div className="main_layout">
      <div className="menu">
        {list_page.map((item) => (
            <p className="layout_btns" key={item.id}>{item.name}</p>
        ))}
      </div>
      <Outlet />
    </div>
  );
};

export default Layout;