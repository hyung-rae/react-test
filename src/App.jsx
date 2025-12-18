import { useState } from "react"
import "./App.css"
import Header from "./components/header/Header"
import Modal from "./components/modal/Modal"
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
      {isOpenCreateModal && <Modal close={handleCloseModal} />}

      <Header openModal={handleOpenModal} />

      <PostList />
    </div>
  )
}

export default App
