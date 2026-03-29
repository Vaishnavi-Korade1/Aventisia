import Topbar from './components/layout/Topbar'
import Sidebar from './components/layout/Sidebar'
import KnowledgeBasePage from './pages/KnowledgeBasePage'

function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      <div className="pt-3 px-3">
        <Topbar />
      </div>
      <div className="flex flex-1 overflow-hidden pt-2">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <KnowledgeBasePage />
        </main>
      </div>
    </div>
  )
}

export default App
