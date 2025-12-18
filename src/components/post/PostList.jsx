import Post from "../post/Post"
import PostForm from "../post/PostForm"
import classes from "./PostList.module.css"

export default function PostList({ isOpenModal, handleClose }) {
  return (
    <div className={classes.container}>
      {isOpenModal && <PostForm close={handleClose} />}

      <Post
        author="Sony"
        content="over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undo"
      />
    </div>
  )
}
