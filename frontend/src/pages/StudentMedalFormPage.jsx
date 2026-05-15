import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm, { FormSection, FormField } from '../components/TransactionForm';
import { createTransaction } from '../api';

export default function StudentMedalFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    studentNumber: '',
    course: '',
    yearLevel: '',
    awardCategory: '',
    eventName: '',
    recognitionLevel: '',
    transactionStatus: 'Pending',
    assignedStaff: '',
    timeIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    remarks: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createTransaction({
      ...formData,
      serviceType: 'Student Medal Request',
      metaDetails: JSON.stringify({ awardCategory: formData.awardCategory, eventName: formData.eventName, recognitionLevel: formData.recognitionLevel }),
    });
    navigate('/transactions');
  };

  return (
    <TransactionForm
      title="Student Medal Request Transaction Log"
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

      <FormSection title="Medal Request Details">
        <FormField label="Award Category" required fullWidth>
          <select
            value={formData.awardCategory}
            onChange={(e) => setFormData({ ...formData, awardCategory: e.target.value })}
          >
            <option value="">Select category</option>
            <option value="Academic Excellence">Academic Excellence</option>
            <option value="Leadership">Leadership</option>
            <option value="Community Service">Community Service</option>
            <option value="Sports Achievement">Sports Achievement</option>
            <option value="Cultural Achievement">Cultural Achievement</option>
            <option value="Other">Other</option>
          </select>
        </FormField>

        <FormField label="Event Name" required fullWidth>
          <input
            type="text"
            value={formData.eventName}
            onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
            placeholder="Name of event or achievement"
          />
        </FormField>

        <FormField label="Recognition Level" required>
          <select
            value={formData.recognitionLevel}
            onChange={(e) => setFormData({ ...formData, recognitionLevel: e.target.value })}
          >
            <option value="">Select level</option>
            <option value="University Level">University Level</option>
            <option value="Regional Level">Regional Level</option>
            <option value="National Level">National Level</option>
            <option value="International Level">International Level</option>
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
            placeholder="Additional remarks"
          />
        </FormField>
      </FormSection>
    </TransactionForm>
  );
}
