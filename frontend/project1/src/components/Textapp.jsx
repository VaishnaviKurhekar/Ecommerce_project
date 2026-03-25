import React, { useState, useCallback } from 'react';

const TextUtilityApp = () => {
  const [text, setText] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const updateText = useCallback((newText) => {
    setText(newText);
    setPreviewText(newText);
  }, []);

  const wordCount = text.trim() === '' ? 0 : text.trim().split(/s+/).length;
  const charCount = text.length;

  const readingTimeMinutes = Math.ceil(wordCount / 238); // Average 238 wpm for non-fiction [web:9]

  const handleUpperCase = () => updateText(text.toUpperCase());
  const handleLowerCase = () => updateText(text.toLowerCase());

  const handleSearch = () => {
    if (!searchTerm) {
      setPreviewText(text);
      return;
    }
    const regex = new RegExp(`(${searchTerm}), 'gi'`);
    setPreviewText(text.replace(regex, '<mark>$1</mark>'));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Text Utility Tool</h1>

      <div style={{ marginBottom: '20px' }}>
        <textarea
          value={text}
          onChange={(e) => updateText(e.target.value)}
          placeholder="Enter your multi-line text here..."
          rows={10}
          cols={60}
          style={{ width: '100%', padding: '10px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button onClick={handleUpperCase} style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Uppercase
        </button>
        <button onClick={handleLowerCase} style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Lowercase
        </button>
        <button onClick={handleSearch} style={{ padding: '10px 20px', background: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Search & Highlight
        </button>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Enter search term"
          style={{ padding: '10px', flex: 1, border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '20px', fontSize: '18px', fontWeight: 'bold' }}>
        <div>Words: {wordCount}</div>
        <div>Characters: {charCount}</div>
        <div>Reading Time: {readingTimeMinutes} min</div>
      </div>

      <div>
        <h3>Preview:</h3>
        <div
          style={{
            minHeight: '150px',
            padding: '20px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            background: '#f8f9fa',
            whiteSpace: 'pre-wrap',
          }}
          dangerouslySetInnerHTML={{ __html: previewText }}
        />
      </div>
    </div>
  );
};

export default TextUtilityApp;