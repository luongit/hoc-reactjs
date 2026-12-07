import { useState } from "react";

function TangSo() {
    const [count, setCount] = useState(0);

    const tangSo = () => {
        // console.log("Button clicked!");
        // count++;
        if (count >= 10) {
            alert("Số đã đạt giới hạn!");
            return;
        } else {
            setCount(count + 1);
        }

        // console.log(count);
    };

    const giamSo = () => {
    
    }
    
    return (
        <div>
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