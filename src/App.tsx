import { useRef } from 'react'
import EmailEditor, { type EditorRef } from 'react-email-editor'
import './App.css'
import ru from './locales/unlayer-ru.json'

const App = () => {
  const editorRef = useRef<EditorRef>(null)

  const customVariables = {
    firstName: {
      name: 'Имя',
      value: '{{firstName}}',
      sample: 'Александр',
    },
    offerId: {
      name: 'ID оффера',
      value: '{{offerId}}',
      sample: '12345',
    },
    url: {
      name: 'Ссылка',
      value: '{{url}}',
      sample: 'https://example.com',
    },
  }

  const exportHtml = () => {
    editorRef.current?.editor?.exportHtml((data) => {
      const { design, html } = data
      console.log('exportHtml', design, html)
    })
  }

  return (
    <div className="app" >
      <EmailEditor
        ref={editorRef}
        options={{
          mergeTags: customVariables,
          locale: 'en-US',
          translations: { 'en-US': ru }
        }}
      />
      <div className="actions">
        <button className="button" onClick={exportHtml}>Export HTML</button>
      </div>
    </div>
  )
}

export default App
