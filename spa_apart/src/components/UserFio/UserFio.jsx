import React, {useState, useEffect} from "react";

const UserFio = () => {
    const [name, set_name] = useState('Нурдин');
    
      const [updated_fio, set_updated_fio] = useState(0);
      const [updated_user, set_updated_user] = useState(0);
    
      useEffect(() => {
        set_name('Джумабаев');
      }, [updated_fio]);

      useEffect(() => {
        set_name('Дуйшеналиевич');
      }, [updated_user]);
      /// массив зависимостей
       useEffect(() => {
        set_name('Нурдин');
      }, []);
    
      return (
        <div>
          <button onClick={() => set_updated_fio(updated_fio + 1)}>Джумабаев</button>
          <p>{name}</p>
          <button onClick={() => set_updated_user(updated_user - 1)}>Дуйшеналиевич</button>
        </div>
      );
}

export default UserFio;