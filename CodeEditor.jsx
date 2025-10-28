import 'codemirror/mode/css/css'
import 'codemirror/mode/htmlmixed/htmlmixed'
import 'codemirror/mode/clike/clike'
import './CodeEditor.css'

const CodeEditor = ({ value, onChange }) => {
  const [language, setLanguage] = useState('javascript')

  const languageOptions = [
    { value: 'javascript', label: 'JavaScript', mode: 'javascript' },
    { value: 'python', label: 'Python', mode: 'python' },
    { value: 'java', label: 'Java', mode: 'text/x-java' },
    { value: 'cpp', label: 'C++', mode: 'text/x-c++src' },
    { value: 'html', label: 'HTML', mode: 'htmlmixed' },
    { value: 'css', label: 'CSS', mode: 'css' }
  ]

  const getMode = () => {
    const lang = languageOptions.find(l => l.value === language)
    return lang ? lang.mode : 'javascript'
  }

  return (
    <div className="code-editor">
      <div className="editor-header">
        <label htmlFor="language-select">Language:</label>
        <select
          id="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="language-select"
        >
          {languageOptions.map(lang => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      <CodeMirror
        value={value}
        options={{
          mode: getMode(),
          theme: 'material',
          lineNumbers: true,
          lineWrapping: true,
          indentUnit: 2,
          tabSize: 2,
          autoCloseBrackets: true,
          matchBrackets: true
        }}
        onBeforeChange={(editor, data, value) => {
          onChange(value)
        }}
      />
    </div>
  )
}

export default CodeEditor