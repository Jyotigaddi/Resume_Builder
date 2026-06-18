function TemplateSelector({ selectedTemplate, setSelectedTemplate }) {
  return (
    <div className="template-selector">
      <h2>Select Resume Template</h2>

      <select
        value={selectedTemplate}
        onChange={(e) =>
          setSelectedTemplate(e.target.value)
        }
      >
        <option value="template1">
          Professional Corporate Layout
        </option>

        <option value="template2">
          Modern Sidebar Layout
        </option>

        <option value="template3">
          Minimal Clean Layout
        </option>
      </select>
    </div>
  );
}

export default TemplateSelector;