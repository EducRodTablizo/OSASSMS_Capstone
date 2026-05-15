export default function TransactionForm({ title, onSubmit, onSaveDraft, onCancel, children }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    if (typeof onSubmit === 'function') {
      onSubmit(event);
    }
  };

  return (
    <form className="page-shell form-page" onSubmit={handleSubmit}>
      <div className="page-heading">
        <div>
          <h2>{title}</h2>
          <p className="text-muted">Complete the form below and submit to save the transaction log.</p>
        </div>
      </div>

      {children}

      <div className="form-actions">
        <button type="button" className="secondary-button" onClick={onSaveDraft}>
          Save Draft
        </button>
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-button">
          Submit
        </button>
      </div>
    </form>
  );
}

export function FormSection({ title, children }) {
  return (
    <section className="panel-card form-section">
      <div className="section-header">
        <h3>{title}</h3>
      </div>
      <div className="form-grid form-grid-2">{children}</div>
    </section>
  );
}

export function FormField({ label, required, optional, fullWidth, children }) {
  return (
    <div className={`form-field ${fullWidth ? 'full-width' : ''}`}> 
      <label>
        <span>{label}</span>
        {required ? <span className="field-required">*</span> : optional ? <span className="field-optional">Optional</span> : null}
      </label>
      {children}
    </div>
  );
}
