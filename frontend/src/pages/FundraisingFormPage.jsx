import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm, { FormSection, FormField } from '../components/TransactionForm';
import { createTransaction } from '../api';

export default function FundraisingFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    studentNumber: '',
    course: '',
    yearLevel: '',
    organizationName: '',
    fundraisingType: '',
    fundraisingDuration: '',
    targetAmount: '',
    transactionStatus: 'Pending',
    assignedStaff: '',
    timeIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    remarks: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createTransaction({
      ...formData,
      serviceType: 'Fundraising',
      metaDetails: JSON.stringify({ fundraisingType: formData.fundraisingType, fundraisingDuration: formData.fundraisingDuration, targetAmount: formData.targetAmount }),
    });
    navigate('/transactions');
  };

  return (
    <TransactionForm
      title="Fundraising Transaction Log"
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

      <FormSection title="Fundraising Details">
        <FormField label="Organization Name" required fullWidth>
          <input
            type="text"
            value={formData.organizationName}
            onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
            placeholder="Organization name"
          />
        </FormField>

        <FormField label="Fundraising Type" required>
          <select
            value={formData.fundraisingType}
            onChange={(e) => setFormData({ ...formData, fundraisingType: e.target.value })}
          >
            <option value="">Select type</option>
            <option value="Product Selling">Product Selling</option>
            <option value="Event/Concert">Event/Concert</option>
            <option value="Donation Drive">Donation Drive</option>
            <option value="Other">Other</option>
          </select>
        </FormField>

        <FormField label="Fundraising Duration" required>
          <input
            type="text"
            value={formData.fundraisingDuration}
            onChange={(e) => setFormData({ ...formData, fundraisingDuration: e.target.value })}
            placeholder="e.g., 2 weeks, 1 month"
          />
        </FormField>

        <FormField label="Target Amount" required>
          <input
            type="number"
            value={formData.targetAmount}
            onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
            placeholder="PHP"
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
            placeholder="Notes or instructions"
          />
        </FormField>
      </FormSection>
    </TransactionForm>
  );
}
