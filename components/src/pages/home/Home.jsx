import profileImage from "../../assets/images/Profile.jpeg";

const Home = () => {
  return (
    <div className="text-center">
      <img src={profileImage} alt="student" height="200" width="200" className="rounded-circle mb-3" />
      <h4>รหัสนักศึกษา: 67133846</h4>
      <h4>นางสาว วรัตถา เตนากุล</h4>
      <p>ชั้นปี 2 คณะเทคโนโลยีสารสนเทศ สาขา วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์(CSI)  มหาวิทยาลัยศรีปทุม</p>
    </div>
  );
};

export default Home;
