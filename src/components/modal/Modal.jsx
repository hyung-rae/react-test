import classes from "./Modal.module.css"

export default function Modal({ children, close }) {
  return (
    <>
      <div className={classes.background} onClick={close} />

      <dialog className={classes.dialog} open>
        {children}
      </dialog>
    </>
  )
}
