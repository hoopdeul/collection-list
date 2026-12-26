import { Navigate, Route, Routes } from "react-router"
import { Footer } from "./components/common/Footer/Footer"
import Header from "./components/common/Header/Header"
import { QuestionPage } from "./components/questions/QuestionPage/QuestionPage"
import QuestionMain from "./components/questions/QuestionMain/QuestionMain"
import CollectionMain from "./components/collections/CollectionMain/CollectionMain"
import { CollectionPage } from "./components/collections/CollectionPage/CollectionPage"

function App() {
  return (
  <>
    <Header />

    <main className="container">
      <Routes>
        <Route
          path='/questions'
          element={<QuestionMain />}
        />

        <Route
          path="/questions/:id"
          element={<QuestionPage />}
        />

        <Route
          path="/collections"
          element={<CollectionMain />}
        />

        <Route
          path="/collections/:id"
          element={<CollectionPage />}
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
