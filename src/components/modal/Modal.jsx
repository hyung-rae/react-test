import classes from "./Modal.module.css"

export default function Modal({ close }) {
  return (
    <>
      <div className={classes.background} onClick={close} />

      <dialog className={classes.dialog} open>
        <h2 className={classes.title}>New Post</h2>
        <form className={classes.form}>
          <div className={classes.field}>
            <label htmlFor="author">Author</label>
            <input id="author" type="text" />
          </div>

          <div className={classes.field}>
            <label htmlFor="content">Content</label>
            <textarea id="content" rows="5"></textarea>
          </div>

          <div className={classes.actions}>
            <button
              type="button"
              className={classes.cancelButton}
              onClick={close}
            >
              Cancel
            </button>
            <button type="submit" className={classes.submitButton}>
              Submit
            </button>
          </div>
        </form>
      </dialog>
    </>
  )
}
