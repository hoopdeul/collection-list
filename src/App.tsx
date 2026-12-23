import { Navigate, Route, Routes } from "react-router"
import { Footer } from "./components/Footer/Footer"
import Header from "./components/Header/Header"
import Main from "./components/Main/Main"
import { QuestionPage } from "./components/QuestionPage/QuestionPage"
import CollectionsPage from "./components/CollectionPage/CollectionPage"

function App() {
  return (
  <>
    <Header />

    <main className="container">
      <Routes>
        <Route
          path='/questions'
          element={<Main />}
        />

        <Route
          path="/questions/:id"
          element={<QuestionPage />}
        />

        <Route
          path="/collections"
          element={<CollectionsPage />}
        />

        <Route 
          path="*"
          element={<Navigate to='/questions' replace />}
        />
      </Routes>
    </main>
    
    <Footer />
  </>
  )
}

export default App
