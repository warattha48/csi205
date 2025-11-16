const users = [
    
    { user: "user", pass: "pass", role: "admin", token: "user" },
  ];

// ตรวจสอบผู้ใช้ โดยรับค่า username และ password แล้วคืนค่า user object (role, token)
export function verifyUser(user, pass) {
  const userFound = users.find((u) => u.user === user && u.pass === pass);
    return userFound ? { role: userFound.role, token: userFound.token } : null;
  } 

