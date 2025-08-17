import { useState, useRef } from "react";

interface EditorProps {
  onAddPost: (title: string, content: string) => void;
}

function Editor({ onAddPost }: EditorProps) {
  const [title, setTitle] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  // NEW handleFormat without execCommand
  const handleFormat = (command: string, value?: string) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    switch (command) {
      case "bold": {
        const strong = document.createElement("strong");
        strong.appendChild(range.extractContents());
        range.insertNode(strong);
        break;
      }
      case "italic": {
        const em = document.createElement("em");
        em.appendChild(range.extractContents());
        range.insertNode(em);
        break;
      }
      case "underline": {
        const u = document.createElement("u");
        u.appendChild(range.extractContents());
        range.insertNode(u);
        break;
      }
      case "heading": {
        const h = document.createElement(value || "h2");
        h.appendChild(range.extractContents());
        range.insertNode(h);
        break;
      }
      case "unorderedList": {
        const ul = document.createElement("ul");
        const li = document.createElement("li");
        li.appendChild(range.extractContents());
        ul.appendChild(li);
        range.insertNode(ul);
        break;
      }
      case "orderedList": {
        const ol = document.createElement("ol");
        const li = document.createElement("li");
        li.appendChild(range.extractContents());
        ol.appendChild(li);
        range.insertNode(ol);
        break;
      }
      case "align": {
        const div = document.createElement("div");
        div.style.textAlign = value || "left";
        div.appendChild(range.extractContents());
        range.insertNode(div);
        break;
      }
      default:
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const htmlContent = contentRef.current?.innerHTML || "";
    if (!title.trim() || !htmlContent.trim()) {
      alert("Please fill in both title and content.");
      return;
    }

    onAddPost(title, htmlContent);

    setTitle("");
    if (contentRef.current) contentRef.current.innerHTML = "";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800">Create New Post</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            type="text"
            placeholder="Enter your post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Content</label>

          <div className="flex flex-wrap gap-2 mb-3">
            <button type="button" onClick={() => handleFormat("bold")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg font-bold">B</button>
            <button type="button" onClick={() => handleFormat("italic")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg italic">I</button>
            <button type="button" onClick={() => handleFormat("underline")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg underline">U</button>

            <button type="button" onClick={() => handleFormat("heading", "h1")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">H1</button>
            <button type="button" onClick={() => handleFormat("heading", "h2")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">H2</button>
            <button type="button" onClick={() => handleFormat("heading", "h3")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">H3</button>

            <button type="button" onClick={() => handleFormat("unorderedList")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">• List</button>
            <button type="button" onClick={() => handleFormat("orderedList")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">1. List</button>

            <button type="button" onClick={() => handleFormat("align", "left")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">⯇</button>
            <button type="button" onClick={() => handleFormat("align", "center")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">≡</button>
            <button type="button" onClick={() => handleFormat("align", "right")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">⯈</button>
            <button type="button" onClick={() => handleFormat("align", "justify")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg">☰</button>
          </div>

          <div
            ref={contentRef}
            contentEditable
            className="w-full min-h-[120px] p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 bg-gray-50"
            style={{ outline: "none" }}
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            Save Post
          </button>
        </div>
      </form>
    </div>
  );
}

export default Editor;
