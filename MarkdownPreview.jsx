import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './MarkdownPreview.css'

const MarkdownPreview = ({ content }) => {
  return (
    <div className="markdown-preview">
      <div className="preview-header">
        <h3>Preview</h3>
      </div>
      <div className="preview-content">
        {content ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
        ) : (
          <p className="empty-message">Nothing to preview yet. Start typing to see the preview.</p>
        )}
      </div>
    </div>
  )
}

export default MarkdownPreview