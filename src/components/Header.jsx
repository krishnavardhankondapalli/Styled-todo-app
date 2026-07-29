import { FaTasks } from "react-icons/fa";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <FaTasks className="logo-icon" />
        <h1>TaskNest</h1>
      </div>

      <p>Organize your daily tasks with ease.</p>
    </header>
  );
};

export default Header;