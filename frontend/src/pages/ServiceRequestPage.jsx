import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams } from 'react-router-dom';
import { createTransaction } from '../api';

const serviceMetadata = {
  'good-moral': { label: 'Good Moral', extra: ['purpose', 'claimDate', 'copies'] },
  'id-replacement': { label: 'ID Replacement', extra: ['reason', 'previousIdNumber', 'replacementFeeStatus'] },
  'student-development-permission': { label: 'Student Development Permission', extra: ['organizationName', 'activityTitle', 'eventDate', 'venue'] },
  fundraising: { label: 'Fundraising', extra: ['organizationName', 'fundraisingType', 'fundraisingDuration', 'targetAmount'] },
  'on-campus-activity': { label: 'On-Campus Activity', extra: ['eventTitle', 'venue', 'expectedParticipants', 'activitySchedule'] },
  'off-campus-activity': { label: 'Off-Campus Activity', extra: ['destination', 'transportationDetails', 'safetyCompliance', 'parentConsentStatus'] },
  'student-medal-request': { label: 'Student Medal Request', extra: ['awardCategory', 'eventName', 'recognitionLevel'] },
  'new-id-application': { label: 'New ID Application', extra: ['enrollmentVerification', 'idPictureStatus', 'biometricsStatus'] },
};

const baseSchema = z.object({
  studentName: z.string().min(1, 'Required'),
  studentNumber: z.string().min(1, 'Required'),
  course: z.string().optional(),
  yearLevel: z.string().optional(),
  contactNumber: z.string().optional(),
  assignedStaff: z.string().optional(),
  timeIn: z.string().optional(),
  timeOut: z.string().optional(),
  priorityLevel: z.string().optional(),
  transactionStatus: z.string().optional(),
  submittedDocuments: z.string().optional(),
  missingDocuments: z.string().optional(),
  verificationStatus: z.string().optional(),
  remarks: z.string().optional(),
  complianceStatus: z.string().optional(),
});

export default function ServiceRequestPage() {
  const { requestType } = useParams();
  const service = serviceMetadata[requestType] || { label: 'Service Request', extra: [] };
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const schema = useMemo(() => {
    return baseSchema.extend(
      service.extra.reduce((acc, field) => ({ ...acc, [field]: z.string().optional() }), {}),
    );
  }, [service.extra]);

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { transactionStatus: 'Pending', priorityLevel: 'Normal' },
  });

  const onSubmit = async (data) => {
    setError('');
    setSubmitted(false);
    try {
      await createTransaction({
        ...data,
        serviceType: service.label,
        metaDetails: JSON.stringify({ service: service.label, extras: service.extra.reduce((acc, key) => ({ ...acc, [key]: data[key] }), {}) }),
      });
      setSubmitted(true);
      navigate('/transactions');
    } catch (err) {
      setError('Unable to submit request, please try again.');
      console.error(err);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <h2>{service.label}</h2>
          <p>Complete the {service.label.toLowerCase()} transaction log with student and service details.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="form-page">
        <section className="panel-card form-section">
          <h3>Student Information</h3>
          <div className="form-grid">
            <label>
              Student Name
              <input {...register('studentName')} />
              {formState.errors.studentName && <span className="field-error">{formState.errors.studentName.message}</span>}
            </label>
            <label>
              Student Number
              <input {...register('studentNumber')} />
              {formState.errors.studentNumber && <span className="field-error">{formState.errors.studentNumber.message}</span>}
            </label>
            <label>
              Course
              <input {...register('course')} />
            </label>
            <label>
              Year Level
              <input {...register('yearLevel')} />
            </label>
            <label>
              Contact Number
              <input {...register('contactNumber')} />
            </label>
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Transaction Information</h3>
          <div className="form-grid">
            <label>
              Assigned Staff
              <input {...register('assignedStaff')} />
            </label>
            <label>
              Time In
              <input type="datetime-local" {...register('timeIn')} />
            </label>
            <label>
              Time Out
              <input type="datetime-local" {...register('timeOut')} />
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
                <option value="For Review">For Review</option>
              </select>
            </label>
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>{service.label} Details</h3>
          <div className="form-grid">
            {service.extra.map((field) => (
              <label key={field}>
                {field.replace(/([A-Z])/g, ' $1').replace(/-/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')}
                <input {...register(field)} />
              </label>
            ))}
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Documentary Compliance</h3>
          <div className="form-grid">
            <label>
              Submitted Documents
              <input {...register('submittedDocuments')} />
            </label>
            <label>
              Missing Documents
              <input {...register('missingDocuments')} />
            </label>
            <label>
              Verification Status
              <input {...register('verificationStatus')} />
            </label>
          </div>
        </section>

        <section className="panel-card form-section">
          <h3>Remarks</h3>
          <textarea rows="4" {...register('remarks')} placeholder="Add notes or processing comments" />
        </section>

        {error && <div className="form-alert">{error}</div>}
        {submitted && <div className="form-success">Transaction submitted successfully.</div>}

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={() => navigate('/transactions')}>
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Submit Transaction
          </button>
        </div>
      </form>
    </div>
  );
}
