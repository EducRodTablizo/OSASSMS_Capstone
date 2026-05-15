import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm, { FormSection, FormField } from '../components/TransactionForm';
import { createTransaction } from '../api';

export default function OffCampusActivityFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    studentNumber: '',
    course: '',
    yearLevel: '',
    eventTitle: '',
    destination: '',
    transportationDetails: '',
    safetyCompliance: '',
    parentConsentStatus: 'Not Submitted',
    transactionStatus: 'Pending',
    assignedStaff: '',
    timeIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    remarks: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createTransaction({
      ...formData,
      serviceType: 'Off-Campus Activity',
      metaDetails: JSON.stringify({ destination: formData.destination, transportationDetails: formData.transportationDetails, safetyCompliance: formData.safetyCompliance, parentConsentStatus: formData.parentConsentStatus }),
    });
    navigate('/transactions');
  };

  return (
    <TransactionForm
      title="Off-Campus Activity Transaction Log"
      onSubmit={handleSubmit}
      onSaveDraft={() => console.log('Draft saved')}
      onCancel={() => navigate('/transactions')}
    >
      <FormSection title="Student Information">
        <FormField label="Student Name" required>
          <input
            type="text"
            value={formData.studentName}
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
            placeholder="Full name"
          />
        </FormField>

        <FormField label="Student Number" required>
          <input
            type="text"
            value={formData.studentNumber}
            onChange={(e) => setFormData({ ...formData, studentNumber: e.target.value })}
            placeholder="YYYY-XXXXX"
          />
        </FormField>

        <FormField label="Course / Program" required>
          <input
            type="text"
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            placeholder="Course or program"
          />
        </FormField>

        <FormField label="Year Level" required>
          <select
            value={formData.yearLevel}
            onChange={(e) => setFormData({ ...formData, yearLevel: e.target.value })}
          >
            <option value="">Select year level</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </FormField>
      </FormSection>

      <FormSection title="Activity Details">
        <FormField label="Event Title" required fullWidth>
          <input
            type="text"
            value={formData.eventTitle}
            onChange={(e) => setFormData({ ...formData, eventTitle: e.target.value })}
            placeholder="Event title"
          />
        </FormField>

        <FormField label="Destination" required fullWidth>
          <input
            type="text"
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            placeholder="Full address of destination"
          />
        </FormField>

        <FormField label="Transportation Details" required fullWidth>
          <textarea
            value={formData.transportationDetails}
            onChange={(e) => setFormData({ ...formData, transportationDetails: e.target.value })}
            rows={3}
            placeholder="Mode of transport, vehicle details, etc."
          />
        </FormField>

        <FormField label="Safety Compliance" required>
          <select
            value={formData.safetyCompliance}
            onChange={(e) => setFormData({ ...formData, safetyCompliance: e.target.value })}
          >
            <option value="">Select status</option>
            <option value="Compliant">Compliant</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Not Compliant">Not Compliant</option>
          </select>
        </FormField>

        <FormField label="Parent Consent Status" required>
          <select
            value={formData.parentConsentStatus}
            onChange={(e) => setFormData({ ...formData, parentConsentStatus: e.target.value })}
          >
            <option value="Not Submitted">Not Submitted</option>
            <option value="Submitted">Submitted</option>
            <option value="Approved">Approved</option>
            <option value="Not Required">Not Required</option>
          </select>
        </FormField>
      </FormSection>

      <FormSection title="Remarks">
        <FormField label="Remarks" fullWidth>
          <textarea
            value={formData.remarks}
            onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            rows={4}
            placeholder="Additional notes or remarks"
          />
        </FormField>
      </FormSection>
    </TransactionForm>
  );
}
