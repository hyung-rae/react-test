import { useState } from "react"
import "./App.css"
import Header from "./components/header/Header"
import PostList from "./components/post/PostList"

function App() {
  const [isOpenCreateModal, setIsOpenCreateModal] = useState(false)

  const handleOpenModal = () => {
    setIsOpenCreateModal(true)
  }

  const handleCloseModal = () => {
    setIsOpenCreateModal(false)
  }

  return (
    <div className="container">
      <Header handleOpen={handleOpenModal} />

      <PostList
        isOpenModal={isOpenCreateModal}
        handleClose={handleCloseModal}
      />
    </div>
  )
}

export default App
