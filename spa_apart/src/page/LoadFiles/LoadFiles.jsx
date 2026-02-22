import React, { useRef } from 'react';
import { useEffect } from 'react';


const LoadFiles = () => {
    const filRef = useRef(null);
    const inputRef = useRef(null);
    const nameRef = useRef(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

  return (
    <div>
        <p ref={nameRef}>Mira</p>

        <button onClick={() => console.log(nameRef.current.p.innerText)}>click</button>

        <input ref={inputRef} type="text" />
        <button onClick={() => inputRef.current.focus()}>focus</button>
    </div>
  )
}

export default LoadFiles;