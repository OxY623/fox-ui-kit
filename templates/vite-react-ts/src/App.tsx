import { CButton } from 'fox-ui-kit'
import { Card } from 'antd'

function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <Card className="w-full max-w-lg shadow-sm">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
          Fox UI Kit
        </p>
        <h1 className="mb-3 text-3xl font-bold text-slate-900">
          Ваш новый проект
        </h1>
        <p className="mb-6 text-slate-600">
          Vite, React, Tailwind CSS, Ant Design и компоненты Fox UI Kit уже настроены.
        </p>
        <CButton type="primary">Начать работу</CButton>
      </Card>
    </main>
  )
}

export default App
