import { useState } from "react";
import './tangso.css'

function TangSo() {
    const [count, setCount] = useState(0);
    const [errorText, setErrorText] = useState('')
    const tangSo = () => {
        // console.log("Button clicked!");
        // count++;
        if (count >= 10) {
            // alert("Số đã đạt giới hạn!");
            setErrorText("Số đã đạt giới hạn!")
            return;
        } else {
            setCount(count + 1);
            setErrorText('')
        }

        // console.log(count);
    };

    const giamSo = () => {
    if (count < 1) {
            // alert("Không được nhỏ hơn 0!");
            setErrorText("Không được nhỏ hơn 0!")
            return;
        } else {
            setCount(count - 1);
             setErrorText('')
        }
    }

    return (
        <div>
            {errorText && <div className="error">Eorror: {errorText}</div>}
            

            <h1>Count: {count}</h1>
            <button onClick={tangSo}>
                Tăng số
            </button>

             <button onClick={giamSo}>
                Giảm số
            </button>
        </div>
    );
}

export default TangSo;