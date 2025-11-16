



import { useEffect } from "react";

// รับ props จาก parent component
const Value = ({ name, intial, type, value, setValue }) => {
  // ใช้ useEffect เพื่อตั้งค่าเริ่มต้นเมื่อ component ถูกสร้าง
  useEffect(() => {
    setValue(intial || 0) // ตั้งค่าตาม intial หรือ 0 ถ้าไม่มี
  }, [intial])

  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto mt-3 p-3"
      style={{ width: 'fit-content', backgroundColor: '#fff' }}
    >
      <h1>{name}</h1>
      <div className="d-flex justify-content-between align-items-center">
        <button className="btn btn-danger" onClick={() => setValue((p) => p - 1)}>
          -
        </button>
        <div className="fs-3">{type === 'real' ? value.toFixed(2) : Math.round(value)}</div>
        <button className="btn btn-success" onClick={() => setValue((p) => p + 1)}>+</button>
      </div>
    </div>
  );
};

export default Value;