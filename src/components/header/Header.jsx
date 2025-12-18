import classes from "./Header.module.css"
import reactLogo from "../../assets/react.svg"
import { FaPlus } from "react-icons/fa"

export default function Header({ handleOpen }) {
  return (
    <header className={classes.header}>
      <a href="https://react.dev" target="_blank">
        <img
          src={reactLogo}
          className={`${classes.logo} ${classes.react}`}
          alt="React logo"
        />
      </a>

      <button className={classes.button} onClick={handleOpen}>
        <span>New Post</span>
        <FaPlus />
      </button>
    </header>
  )
}
