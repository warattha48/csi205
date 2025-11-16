const Footer = () => {
  return (
    <footer className="bg-primary text-white text-center py-1 mt-3 w-100  justify-content-between align-items-center">
      <div className="text-center">
        มหาวิทยาลัยศรีปทุม | คณะเทคโนโลยีสารสนเทศ |
        วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์
      </div>
      <div>
        <a
          href="https://www.instagram.com/taengmo_mor/"
          target="_blank"
          className="social-link instagram-link"
        >
          <i className="bi bi-instagram"></i> taeng_mo
        </a>

        <a
          href="https://www.facebook.com/warattha.tenakul.33"
          target="_blank"
          className="social-link facebook-link"
        >
          <i className="bi bi-facebook"></i> Warattha Tenakul
        </a>
      </div>
    </footer>
  );
};

export default Footer;
