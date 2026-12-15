import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

export function RichTextEditor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Введіть текст нотатки або опису...</p>'
  });

  if (!editor) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Редактор нотаток (Lazy Tiptap)</h2>
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden">
        <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className="px-2.5 py-1 rounded hover:bg-slate-800 font-bold text-slate-200"
          >
            B
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className="px-2.5 py-1 rounded hover:bg-slate-800 italic text-slate-200"
          >
            I
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className="px-2.5 py-1 rounded hover:bg-slate-800 text-slate-200"
          >
            • Список
          </button>
        </div>
        <EditorContent editor={editor} className="p-4 text-sm text-slate-200 min-h-24 focus:outline-none" />
      </div>
    </div>
  );
}
