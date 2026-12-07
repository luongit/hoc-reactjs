import { useState } from 'react';
import './change-color.css'

function ChangeColor () {
    const [textColor, setTextColor] = useState('black');
    const [bgColor, setBgColor] = useState('white');
    const doiMauNen = (mauNen) => {
        setBgColor(mauNen);
    }

    function doiMauChu(mauChu) {
        setTextColor(mauChu);
    }
    // function doiMau2(mauNen) {
    //     alert("Đổi màu nền thành: " + mauNen);
    // }

    return (
        <div>
            <h1>Change Color</h1>
            <div className="color-buttons">
                <button onClick={() => doiMauNen('blue')}>Nền xanh</button>
                <button onClick={() => doiMauNen('yellow')}>Nền vàng</button>
                <button onClick={() => doiMauNen('purple')}>Nền tím</button>
                <button onClick={() => doiMauNen('pink')} doiMau2>Nền hồng</button>
            </div>

              <div className="color-buttons">
                <button onClick={() => doiMauChu('white')}>Màu xanh</button>
                <button onClick={() => doiMauChu('red')}>Màu vàng</button>
                <button onClick={() => doiMauChu('purple')}>Màu tím</button>
                <button onClick={() => doiMauChu('pink')} doiMau2>Màu hồng</button>
            </div>
            <div style={{
                backgroundColor: bgColor,
                width: "500px",
                margin: "auto",
                color: "red",
                padding: "10px",
                color: textColor,
            }}>
                <h2>{bgColor}</h2>
                <h3>Đã đốn hạ 6 cây xoài biển có độc tố tại Công viên Bãi Trước ở Vũng Tàu</h3>
                <p>Sáng 7/12, Công ty Cổ phần Phát triển công viên cây xanh và Đô thị Vũng Tàu (UPC) phối hợp cùng Trung tâm cung ứng dịch vụ công phường Vũng Tàu tiến hành đốn hạ 6 cây xoài biển có độc tố tại khu vực Công viên Bãi Trước.</p>
            </div>

        </div>
    )

}


export default ChangeColor;