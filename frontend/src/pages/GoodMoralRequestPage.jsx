import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { createTransaction } from '../api';

const formSchema = z.object({
  studentName: z.string().min(2, 'Name is required'),
  studentNumber: z.string().regex(/^\d{4}-\d{5}$/, 'Format must be YYYY-XXXXX'),
  course: z.string().optional(),
  yearLevel: z.string().optional(),
  contactNumber: z.string().optional(),
  assignedStaff: z.string().min(1, 'Select a staff member'),
  timeIn: z.string().optional(),
  priorityLevel: z.enum(['Normal', 'High', 'Urgent']),
  transactionStatus: z.string(),
  purposeOfRequest: z.string().min(1, 'Purpose is required'),
  claimDate: z.string().optional(),
  numberOfCopies: z.coerce.number().min(1, 'At least one copy is required'),
  documents: z.array(z.string()).optional(),
  remarks: z.string().optional(),
});

const availableDocuments = ['Valid Student ID', 'Registration Form', 'Clearance'];

export default function GoodMoralRequestPage() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, watch, setValue, formState } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: '',
      studentNumber: '',
      course: '',
      yearLevel: '',
      contactNumber: '',
      assignedStaff: '',
      timeIn: '',
      priorityLevel: 'Normal',
      transactionStatus: 'Pending',
      purposeOfRequest: '',
      claimDate: '',
      numberOfCopies: 1,
      documents: [],
      remarks: '',
    },
  });

  const selectedDocuments = watch('documents') || [];

  const toggleDocument = (doc) => {
    const current = selectedDocuments || [];
    const next = current.includes(doc)
      ? current.filter((value) => value !== doc)
      : [...current, doc];
    setValue('documents', next, { shouldValidate: true });
  };

  const onSubmit = async (values) => {
    setSubmitError('');
    setSubmitted(false);

    try {
      await createTransaction({
        ...values,
        serviceType: 'Good Moral',
      });
      setSubmitted(true);
      navigate('/transactions');
    } catch (error) {
      console.error(error);
      setSubmitError('Unable to submit the Good Moral request at this time.');
    }
  };

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <h2>Good Moral Certificate Request</h2>
          <p>Fill in the Good Moral transaction details and submit it to the system.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="form-page">
        <section className="panel-card form-section">
          <h3>Student Information</h3>
          <div className="form-grid">
            <label>
              Student Name
              <input {...register('studentName')} placeholder="Juan Dela Cruz" />
              {formState.errors.studentName && <span className="field-error">{formState.errors.studentName.message}</span>}
            </label>
            <label>
              Student Number
              <input {...register('studentNumber')} placeholder="2024-00001" />
              {formState.errors.studentNumber && <span className="field-error">{formState.errors.studentNumber.message}</span>}
            </label>
            <label>
              Course
              <input {...register('course')} placeholder="BS Information Technology" />
            </label>
            <label>
              Year Level
              <input {...register('yearLevel')} placeholder="3rd Year" />
            </label>
            <label>
              Contact Number
              <input {...register('contactNumber')} placeholder="0917-123-4567" />
            </label>
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Transaction Information</h3>
          <div className="form-grid">
            <label>
              Assigned Staff
              <select {...register('assignedStaff')}>
                <option value="">Select staff</option>
                <option value="Maria Santos">Maria Santos</option>
                <option value="Pedro Garcia">Pedro Garcia</option>
              </select>
              {formState.errors.assignedStaff && <span className="field-error">{formState.errors.assignedStaff.message}</span>}
            </label>
            <label>
              Time In
              <input type="datetime-local" {...register('timeIn')} />
            </label>
            <label>
              Priority Level
              <select {...register('priorityLevel')}>
                <option value="Normal">Normal</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </label>
            <label>
              Transaction Status
              <select {...register('transactionStatus')}>
                <option value="Pending">Pending</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </label>
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Good Moral Request Details</h3>
          <div className="form-grid">
            <label className="full-width">
              Purpose of Request
              <textarea rows="3" {...register('purposeOfRequest')} placeholder="Reason for requesting the Good Moral certificate" />
              {formState.errors.purposeOfRequest && <span className="field-error">{formState.errors.purposeOfRequest.message}</span>}
            </label>
            <label>
              Claim Date
              <input type="date" {...register('claimDate')} />
            </label>
            <label>
              Number of Copies
              <input type="number" min="1" {...register('numberOfCopies', { valueAsNumber: true })} />
              {formState.errors.numberOfCopies && <span className="field-error">{formState.errors.numberOfCopies.message}</span>}
            </label>
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Documentary Compliance</h3>
          <div className="form-grid checkbox-grid">
            {availableDocuments.map((doc) => (
              <label key={doc} className="checkbox-field">
                <input
                  type="checkbox"
                  checked={selectedDocuments.includes(doc)}
                  onChange={() => toggleDocument(doc)}
                />
                <span>{doc}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Remarks</h3>
          <textarea rows="4" {...register('remarks')} placeholder="Add processing notes or special instructions" />
        </section>

        {submitError && <div className="form-alert">{submitError}</div>}
        {submitted && <div className="form-success">Good Moral request submitted successfully.</div>}

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={() => navigate('/transactions')}>
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Submit Good Moral
          </button>
        </div>
      </form>
    </div>
  );
}
