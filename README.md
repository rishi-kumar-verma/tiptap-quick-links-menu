# tiptap-quick-links-menu 🧩

[![npm version](https://img.shields.io/npm/v/tiptap-quick-links-menu)](https://www.npmjs.com/package/tiptap-quick-links-menu)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/rishi-kumar-verma/tiptap-quick-links-menu?style=social)](https://github.com/rishi-kumar-verma/tiptap-quick-links-menu)

A Tiptap extension + React UI that lets users insert predefined UTM-tracked links into the editor via chip-style buttons. Built for marketing, analytics, and editorial workflows.

## 🔧 Installation

```bash
npm install tiptap-quick-links-menu @tiptap/react @tiptap/starter-kit
```

Works with Tiptap 3 and React 17, 18 or 19.

## 🚀 Usage

```tsx
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { QuickLinksMenu, QuickLinksMenuUI } from 'tiptap-quick-links-menu';

const links = [
  { label: 'Docs', url: 'https://example.com/docs?utm_source=editor' },
  { label: 'Signup', url: 'https://example.com/signup?utm_source=editor' },
];

export default function Editor() {
  const editor = useEditor({
    extensions: [StarterKit, QuickLinksMenu.configure({ links })],
    content: '<p>Click a button to insert a link.</p>',
  });

  return (
    <div>
      <QuickLinksMenuUI editor={editor} links={links} />
      <EditorContent editor={editor} />
    </div>
  );
}
```

The extension needs Tiptap's `Link` extension, which `StarterKit` includes.

## 🧩 API

### `<QuickLinksMenuUI editor={editor} links={links} />`

Shows one button for each link. Clicking a button inserts that link at the cursor.

| Prop | Type | Description |
|------|------|-------------|
| `editor` | `Editor \| null` | The editor from `useEditor` |
| `links` | `Array<{ label: string; url: string }>` | The buttons to show |

### `QuickLinksMenu.configure({ links })`

| Option | Type | Description |
|--------|------|-------------|
| `links` | `Array<{ label: string; url: string }>` | List of quick links |

### `editor.commands.insertQuickLink(label, url)`

Inserts a link with the given label and URL. Use it to build your own buttons:

```ts
editor.commands.insertQuickLink('Docs', 'https://example.com/docs?utm_source=editor');
```

If text is selected, or the cursor is inside a link, the new link replaces it.

## 👨‍💻 Author

Made with ❤️ by [Rishi Kumar Verma](https://github.com/rishi-kumar-verma)

## 🪪 License

MIT
