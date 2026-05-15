import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm, { FormSection, FormField } from '../components/TransactionForm';
import { createTransaction } from '../api';

export default function IDReplacementFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    studentNumber: '',
    course: '',
    yearLevel: '',
    contactNumber: '',
    assignedStaff: '',
    timeIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    timeOut: '',
    priorityLevel: 'Normal',
    transactionStatus: 'Pending',
    lostOrDamagedReason: '',
    previousIDNumber: '',
    replacementFeeStatus: 'Unpaid',
    remarks: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createTransaction({
      ...formData,
      serviceType: 'ID Replacement',
      metaDetails: JSON.stringify({ lostOrDamagedReason: formData.lostOrDamagedReason, previousIDNumber: formData.previousIDNumber, replacementFeeStatus: formData.replacementFeeStatus }),
    });
    navigate('/transactions');
  };

  return (
    <TransactionForm
      title="ID Replacement Transaction Log"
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
            placeholder="Enter full name"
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

        <FormField label="Contact Number" fullWidth>
          <input
            type="tel"
            value={formData.contactNumber}
            onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
            placeholder="+63 XXX XXX XXXX"
          />
        </FormField>
      </FormSection>

      <FormSection title="Transaction Information">
        <FormField label="Assigned Staff" required>
          <select
            value={formData.assignedStaff}
            onChange={(e) => setFormData({ ...formData, assignedStaff: e.target.value })}
          >
            <option value="">Select staff</option>
            <option value="Maria Santos">Maria Santos</option>
            <option value="Pedro Garcia">Pedro Garcia</option>
            <option value="Carlos Ramos">Carlos Ramos</option>
            <option value="Ana Cruz">Ana Cruz</option>
          </select>
        </FormField>

        <FormField label="Time In" required>
          <input
            type="time"
            value={formData.timeIn}
            onChange={(e) => setFormData({ ...formData, timeIn: e.target.value })}
          />
        </FormField>

        <FormField label="Time Out">
          <input
            type="time"
            value={formData.timeOut}
            onChange={(e) => setFormData({ ...formData, timeOut: e.target.value })}
          />
        </FormField>

        <FormField label="Priority Level">
          <select
            value={formData.priorityLevel}
            onChange={(e) => setFormData({ ...formData, priorityLevel: e.target.value })}
          >
            <option value="Normal">Normal</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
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

      <FormSection title="ID Replacement Details">
        <FormField label="Lost / Damaged Reason" required fullWidth>
          <textarea
            value={formData.lostOrDamagedReason}
            onChange={(e) => setFormData({ ...formData, lostOrDamagedReason: e.target.value })}
            rows={3}
            placeholder="Explain the reason for ID replacement..."
          />
        </FormField>

        <FormField label="Previous ID Number">
          <input
            type="text"
            value={formData.previousIDNumber}
            onChange={(e) => setFormData({ ...formData, previousIDNumber: e.target.value })}
            placeholder="Enter if known"
          />
        </FormField>

        <FormField label="Replacement Fee Status" required>
          <select
            value={formData.replacementFeeStatus}
            onChange={(e) => setFormData({ ...formData, replacementFeeStatus: e.target.value })}
          >
            <option value="Unpaid">Unpaid</option>
            <option value="Paid">Paid</option>
            <option value="Waived">Waived</option>
          </select>
        </FormField>
      </FormSection>

      <FormSection title="Remarks">
        <FormField label="Remarks" fullWidth>
          <textarea
            value={formData.remarks}
            onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            rows={4}
            placeholder="Enter any additional notes or remarks..."
          />
        </FormField>
      </FormSection>
    </TransactionForm>
  );
}
