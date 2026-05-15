import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm, { FormSection, FormField } from '../components/TransactionForm';
import { createTransaction } from '../api';

export default function StudentDevelopmentFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    studentNumber: '',
    course: '',
    yearLevel: '',
    eventTitle: '',
    venue: '',
    expectedParticipants: '',
    activitySchedule: '',
    transactionStatus: 'Pending',
    assignedStaff: '',
    timeIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    remarks: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createTransaction({
      ...formData,
      serviceType: 'Student Development Permission',
      metaDetails: JSON.stringify({ venue: formData.venue, expectedParticipants: formData.expectedParticipants, activitySchedule: formData.activitySchedule }),
    });
    navigate('/transactions');
  };

  return (
    <TransactionForm
      title="Student Development Permission Transaction Log"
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

        <FormField label="Venue" required>
          <input
            type="text"
            value={formData.venue}
            onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
            placeholder="e.g., PUP Gymnasium, Room 301"
          />
        </FormField>

        <FormField label="Expected Participants" required>
          <input
            type="number"
            value={formData.expectedParticipants}
            onChange={(e) => setFormData({ ...formData, expectedParticipants: e.target.value })}
            placeholder="Number of attendees"
          />
        </FormField>

        <FormField label="Activity Schedule" required fullWidth>
          <input
            type="text"
            value={formData.activitySchedule}
            onChange={(e) => setFormData({ ...formData, activitySchedule: e.target.value })}
            placeholder="e.g., May 15, 2026 - 9:00 AM to 5:00 PM"
          />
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

        <FormField label="Transaction Status" required>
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
            placeholder="Additional comments"
          />
        </FormField>
      </FormSection>
    </TransactionForm>
  );
}
