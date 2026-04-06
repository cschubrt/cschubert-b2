import Logo from "../assets/react.svg";

export default function Header() {
  return (
    <header>
      <img src={Logo} className="app-logo" alt="logo" />
    </header>
  )
}