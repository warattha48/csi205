import "./Login.css";
import { useRef } from "react";
import { verifyUser } from "../../data/users";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
function Login({ setToken, setRole }) {
  const userRef = useRef();
  const passRef = useRef();

  
  const handleSubmit = (e) => {
    
    e.preventDefault(); 
    
   
    const user = userRef.current.value.trim();
    const pass = passRef.current.value.trim();
    const userInfo = verifyUser(user, pass);
    
    if (userInfo === null) {
      alert("Invalid username or password");
      userRef.current.value = "";
      passRef.current.value = "";
      userRef.current.focus();
    } else {
     
      setToken(userInfo.token);
      setRole(userInfo.role)
     
    }
  };


  // ในไฟล์ Login.jsx ของคุณ

// ... (ส่วน import และฟังก์ชัน handleSubmit ยังเหมือนเดิม) ...

return (
  // ไม่ต้องมี div หุ้ม Form อีกแล้ว เพราะเราจะให้ Form เป็น login-container หลัก
  <Form onSubmit={handleSubmit} className="login-container"> 

    <Form.Label htmlFor="username">Username</Form.Label>
    <Form.Control
      type="text"
      id="username"
      aria-describedby="usernameHelpBlock"
      placeholder="user"
      // ลบ style={{ textAlign: "center" }} ออกไป
      ref={userRef}
    />

    <Form.Label htmlFor="password">Password</Form.Label>
    <Form.Control
      type="password"
      id="password"
      aria-describedby="passwordHelpBlock"
      placeholder="pass"
      // ลบ style={{ textAlign: "center" }} ออกไป
      ref={passRef}
    />

    {/* 🚨 สิ่งสำคัญ: เพิ่ม className="login-submit-button" ที่ปุ่ม */}
    <Button type="submit" className="login-submit-button"> 
      Login
    </Button>
  </Form>
);





    
  //   <Form onSubmit={handleSubmit} className="login-container"> 
      
  //     <Form.Label htmlFor="username">Username</Form.Label>
  //     <Form.Control
  //       type="text"
  //       id="username"
  //       aria-describedby="usernameHelpBlock"
  //       placeholder="user"
  //       style={{ textAlign: "center" }}
  //       ref={userRef}
  //     />
      
  //     <Form.Label htmlFor="password">Password</Form.Label>
  //     <Form.Control
  //       type="password"
  //       id="password"
  //       aria-describedby="passwordHelpBlock"
  //       placeholder="pass"
  //       style={{ textAlign: "center" }}
  //       ref={passRef}
  //     />

  //     {/* 3. เปลี่ยนเป็น <Button> ของ Bootstrap และกำหนด type="submit" */}
  //     <Button type="submit" className="mt-3">
  //       Login
  //     </Button>
  //   </Form>
    
  
}

export default Login;


