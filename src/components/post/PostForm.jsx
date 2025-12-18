import Modal from "../modal/Modal"
import classes from "./PostForm.module.css"

export default function PostForm({ close }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    window.alert("submit!")
    close()
  }

  return (
    <Modal close={close}>
      <h2 className={classes.title}>New Post</h2>
      <form className={classes.form} onSubmit={handleSubmit}>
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
    </Modal>
  )
}
