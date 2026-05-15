import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm, { FormSection, FormField } from '../components/TransactionForm';
import { createTransaction } from '../api';

export default function NewIDFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    studentNumber: '',
    course: '',
    yearLevel: '',
    enrollmentVerification: 'Not Verified',
    idPictureStatus: 'Not Submitted',
    biometricsStatus: 'Not Completed',
    transactionStatus: 'Pending',
    assignedStaff: '',
    timeIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    remarks: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createTransaction({
      ...formData,
      serviceType: 'New ID Application',
      metaDetails: JSON.stringify({ enrollmentVerification: formData.enrollmentVerification, idPictureStatus: formData.idPictureStatus, biometricsStatus: formData.biometricsStatus }),
    });
    navigate('/transactions');
  };

  return (
    <TransactionForm
      title="New ID Application Transaction Log"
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

      <FormSection title="ID Application Details">
        <FormField label="Enrollment Verification" required>
          <select
            value={formData.enrollmentVerification}
            onChange={(e) => setFormData({ ...formData, enrollmentVerification: e.target.value })}
          >
            <option value="Not Verified">Not Verified</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
          </select>
        </FormField>

        <FormField label="ID Picture Status" required>
          <select
            value={formData.idPictureStatus}
            onChange={(e) => setFormData({ ...formData, idPictureStatus: e.target.value })}
          >
            <option value="Not Submitted">Not Submitted</option>
            <option value="Submitted">Submitted</option>
            <option value="Approved">Approved</option>
            <option value="Needs Retake">Needs Retake</option>
          </select>
        </FormField>

        <FormField label="Biometrics Status" required>
          <select
            value={formData.biometricsStatus}
            onChange={(e) => setFormData({ ...formData, biometricsStatus: e.target.value })}
          >
            <option value="Not Completed">Not Completed</option>
            <option value="Completed">Completed</option>
            <option value="Scheduled">Scheduled</option>
          </select>
        </FormField>

        <FormField label="Assigned Staff" required>
          <select
            value={formData.assignedStaff}
            onChange={(e) => setFormData({ ...formData, assignedStaff: e.target.value })}
          >
            <option value="">Select staff</option>
            <option value="Maria Santos">Maria Santos</option>
            <option value="Pedro Garcia">Pedro Garcia</option>
          </select>
        </FormField>

        <FormField label="Transaction Status" required fullWidth>
          <select
            value={formData.transactionStatus}
            onChange={(e) => setFormData({ ...formData, transactionStatus: e.target.value })}
          >
            <option value="Pending">Pending</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
            <option value="For Review">For Review</option>
          </select>
        </FormField>
      </FormSection>

      <FormSection title="Remarks">
        <FormField label="Remarks" fullWidth>
          <textarea
            value={formData.remarks}
            onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            rows={4}
            placeholder="Notes or comments"
          />
        </FormField>
      </FormSection>
    </TransactionForm>
  );
}
