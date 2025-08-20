import React, { useState, useCallback, useMemo } from 'react';
import { createEditor, type Descendant, type BaseEditor, Text } from 'slate';
import { Slate, Editable, withReact, ReactEditor } from 'slate-react';
import { withHistory } from 'slate-history';
import { marked } from 'marked';


// TypeScript types (same as before)
type CustomElement = { 
  type: 'paragraph' | 'code' | 'heading' | 'blockquote' | 'list-item'; 
  children: CustomText[] 
};
type CustomText = { 
  text: string; 
  bold?: boolean; 
  italic?: boolean; 
  code?: boolean;
  underline?: boolean;
};

declare module 'slate' {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}

const initialValue: Descendant[] = [
  {
    type: 'paragraph',
    children: [{ text: '' }],
  },
];

// Improved serialization to markdown
const serializeToMarkdown = (nodes: Descendant[]): string => {
  return nodes.map(node => {
    if (Text.isText(node)) {
      let text = node.text;
      if (node.bold) text = `**${text}**`;
      if (node.italic) text = `*${text}*`;
      if (node.code) text = `\`${text}\``;
      if (node.underline) text = `<u>${text}</u>`;
      return text;
    }

    const children = serializeToMarkdown(node.children);
    
    switch (node.type) {
      case 'heading':
        return `# ${children}\n\n`;
      case 'code':
        return `\`\`\`\n${children}\n\`\`\`\n\n`;
      case 'blockquote':
        return `> ${children.replace(/\n/g, '\n> ')}\n\n`;
      case 'list-item':
        return `- ${children}\n`;
      case 'paragraph':
        return `${children}\n\n`;
      default:
        return children;
    }
  }).join('');
};

const MarkdownEditor = () => {
  const [editor] = useState(() => withReact(withHistory(createEditor())));
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [value, setValue] = useState<Descendant[]>(initialValue);
  
  const renderElement = useCallback((props: any) => {
    switch (props.element.type) {
      case 'code':
        return <CodeElement {...props} />;
      case 'heading':
        return <HeadingElement {...props} />;
      case 'blockquote':
        return <BlockquoteElement {...props} />;
      case 'list-item':
        return <ListItemElement {...props} />;
      default:
        return <DefaultElement {...props} />;
    }
  }, []);

  const renderLeaf = useCallback((props: any) => {
    return <Leaf {...props} />;
  }, []);

  const toggleViewMode = () => {
    setViewMode(viewMode === 'edit' ? 'preview' : 'edit');
  };

  // Get the current markdown content
  const markdownContent = useMemo(() => {
    return serializeToMarkdown(value);
  }, [value]);

  return (
    <div className="markdown-editor-container w-full h-full">
      <Slate 
        editor={editor} 
        initialValue={initialValue}
        onChange={newValue => setValue(newValue)}
      >
        <div className="editor-toolbar">
          <div className="toolbar-buttons">
            <MarkdownButton format="heading" editor={editor} icon="H" />
            <MarkdownButton format="bold" editor={editor} icon="B" />
            <MarkdownButton format="italic" editor={editor} icon="I" />
            <MarkdownButton format="underline" editor={editor} icon="U" />
            <MarkdownButton format="code" editor={editor} icon="</>" />
            <MarkdownButton format="blockquote" editor={editor} icon="❝" />
            <MarkdownButton format="list-item" editor={editor} icon="•" />
          </div>
          <button 
            onClick={toggleViewMode}
            className="view-toggle"
          >
            {viewMode === 'edit' ? 'Preview' : 'Edit'}
          </button>
        </div>

        {viewMode === 'edit' ? (
          <Editable
            className="px-2 mt-0 pt-0 h-full border-0 outline-0 "
            renderElement={renderElement}
            renderLeaf={renderLeaf}
            placeholder="Write some markdown..."
            spellCheck
            autoFocus
          />
        ) : (
          <div 
            className="markdown-preview h-full markdown border-0"
            dangerouslySetInnerHTML={{ 
              __html: marked.parse(markdownContent) 
            }}
          />
        )}
      </Slate>
      
      {/* Debug output (optional)
      {process.env.NODE_ENV === 'development' && (
        <div className="debug-output">
          <h3>Markdown Output:</h3>
          <pre>{markdownContent}</pre>
        </div>
      )} */}
    </div>
  );
};

const DefaultElement = (props: any) => {
  return <p className="slate-p" {...props.attributes}>{props.children}</p>;
};

const CodeElement = (props: any) => {
  return (
    <pre className="slate-code" {...props.attributes}>
      <code>{props.children}</code>
    </pre>
  );
};

const HeadingElement = (props: any) => {
  return <h1 className="slate-heading" {...props.attributes}>{props.children}</h1>;
};

const BlockquoteElement = (props: any) => {
  return <blockquote className="slate-blockquote" {...props.attributes}>{props.children}</blockquote>;
};

const ListItemElement = (props: any) => {
  return <li className="slate-list-item" {...props.attributes}>{props.children}</li>;
};

const Leaf = (props: any) => {
  return (
    <span
      {...props.attributes}
      className={`
        ${props.leaf.bold ? 'slate-bold' : ''}
        ${props.leaf.italic ? 'slate-italic' : ''}
        ${props.leaf.underline ? 'slate-underline' : ''}
        ${props.leaf.code ? 'slate-inline-code' : ''}
      `}
    >
      {props.children}
    </span>
  );
};

// Button component remains the same as previous example
const MarkdownButton = ({ format, editor, icon }: { format: string; editor: any; icon: string }) => {
  const isActive = useMemo(() => {
    if (format === 'heading') {
      const [match] = Array.from(
        (editor as any).nodes({
          match: (n: any) => n.type === 'heading',
        })
      );
      return !!match;
    }

    const marks = (editor as any).getMarks();
    return marks ? marks[format] === true : false;
  }, [editor, format]);

  const handleClick = useCallback(
    (event: React.MouseEvent) => {
      event.preventDefault();

      if (format === 'heading') {
        const [match] = (editor as any).nodes({
          match: (n: any) => n.type === 'heading',
        });

        (editor as any).unwrapNodes({
          match: (n: any) => n.type === 'heading',
          split: true,
        });

        if (!match) {
          (editor as any).wrapNodes({
            type: 'heading',
            children: [],
          });
        }
      } else {
        // Toggle mark
        const marks = (editor as any).getMarks();
        if (marks && marks[format]) {
          (editor as any).removeMark(format);
        } else {
          (editor as any).addMark(format, true);
        }
      }
    },
    [editor, format]
  );

  return (
    <button
      onMouseDown={handleClick}
      style={{
        backgroundColor: isActive ? '#ddd' : 'white',
        border: '1px solid #ddd',
        borderRadius: '4px',
        padding: '5px 10px',
        cursor: 'pointer',
      }}
    >
      {icon}
    </button>
  )
};

export default MarkdownEditor;