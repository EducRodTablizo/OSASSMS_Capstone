export function FormField({ label, children, error, optional }) {
  return (
    <div className="form-field">
      <label>
        <span>{label}</span>
        {optional ? <span className="field-optional">Optional</span> : <span className="field-required">*</span>}
      </label>
      {children}
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}
