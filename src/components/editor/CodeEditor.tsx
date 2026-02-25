import MonacoEditor, { OnChange, OnMount } from '@monaco-editor/react';

interface Props {
  language: string;
  value: string;
  onChange: OnChange;
  readOnly?: boolean;
  onMount?: OnMount;
}

export default function CodeEditor({ language, value, onChange, readOnly, onMount }: Props) {
  return (
    <div className="h-full overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
      <MonacoEditor
        height="100%"
        language={language}
        theme="vs-dark"
        value={value}
        onChange={onChange}
        onMount={onMount}
        options={{
          readOnly,
          minimap: { enabled: true },
          fontSize: 14,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          smoothScrolling: true
        }}
      />
    </div>
  );
}

