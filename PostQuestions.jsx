import React, { useState } from 'react';
import { Controlled as CodeMirror } from 'react-codemirror2';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
import 'codemirror/mode/javascript/javascript';

const PostQuestions = () => {
  const [code, setCode] = useState('');
  const [markdown, setMarkdown] = useState('');

  return (
    <div className="post-container">
      <h2>Create a Post</h2>
      <textarea
        placeholder="Write your question here..."
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
      />
      <CodeMirror
        value={code}
        options={{
          mode: 'javascript',
          theme: 'material',
          lineNumbers: true,
        }}
        onBeforeChange={(editor, data, value) => setCode(value)}
      />
      <h3>Preview</h3>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
};

export default PostQuestions;
