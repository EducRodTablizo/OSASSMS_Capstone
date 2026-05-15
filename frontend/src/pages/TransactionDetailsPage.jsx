import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, FileText, Clock, CheckCircle2, Edit, Printer } from 'lucide-react';
import { fetchTransactionById } from '../api';

export default function TransactionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    if (id) {
      fetchTransactionById(id).then(setTransaction).catch(console.error);
    }
  }, [id]);

  if (!transaction) {
    return <div className="page-shell">Loading transaction details…</div>;
  }

  const statusColor = transaction.transactionStatus === 'Completed' ? '#1D9E75' : transaction.transactionStatus === 'Pending' ? '#BA7517' : '#1B3A6B';

  return (
    <div className="page-shell">
      <div className="flex items-center justify-between mb-6 page-heading">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/transactions')}
            className="icon-button"
          >
            <ArrowLeft className="nav-icon" style={{ color: '#580000' }} />
          </button>
          <div>
            <h2>Transaction Details</h2>
            <p className="text-muted">Transaction ID: {transaction.transactionId}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="secondary-button flex items-center gap-2">
            <Printer className="icon-sm" /> Print
          </button>
          <button className="primary-button flex items-center gap-2">
            <Edit className="icon-sm" /> Edit Transaction
          </button>
        </div>
      </div>

      <div className="detail-layout">
        <div className="detail-column">
          <div className="panel-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
                <User className="icon-sm" style={{ color: '#580000' }} />
              </div>
              <h3>Student Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="detail-label">Student Name</div>
                <div className="detail-value">{transaction.studentName}</div>
              </div>
              <div>
                <div className="detail-label">Student Number</div>
                <div className="detail-value">{transaction.studentNumber}</div>
              </div>
              <div>
                <div className="detail-label">Course / Program</div>
                <div className="detail-value">{transaction.course || 'N/A'}</div>
              </div>
              <div>
                <div className="detail-label">Year Level</div>
                <div className="detail-value">{transaction.yearLevel || 'N/A'}</div>
              </div>
              <div className="col-span-2">
                <div className="detail-label">Contact Number</div>
                <div className="detail-value">{transaction.contactNumber || 'N/A'}</div>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
                <FileText className="icon-sm" style={{ color: '#580000' }} />
              </div>
              <h3>Service Details</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="detail-label">Service Type</div>
                <div className="detail-value">{transaction.serviceType}</div>
              </div>
              <div>
                <div className="detail-label">Purpose</div>
                <div className="detail-value">{transaction.purposeOfRequest || 'N/A'}</div>
              </div>
              <div>
                <div className="detail-label">Number of Copies</div>
                <div className="detail-value">{transaction.numberOfCopies ?? 'N/A'}</div>
              </div>
              <div>
                <div className="detail-label">Claim Date</div>
                <div className="detail-value">{transaction.claimDate || 'N/A'}</div>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
                <Clock className="icon-sm" style={{ color: '#580000' }} />
              </div>
              <h3>Transaction Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="detail-label">Assigned Staff</div>
                <div className="detail-value">{transaction.assignedStaff || 'Unassigned'}</div>
              </div>
              <div>
                <div className="detail-label">Priority Level</div>
                <div className="detail-value">{transaction.priorityLevel || 'Normal'}</div>
              </div>
              <div>
                <div className="detail-label">Time In</div>
                <div className="detail-value">{transaction.timeIn || 'Not provided'}</div>
              </div>
              <div>
                <div className="detail-label">Time Out</div>
                <div className="detail-value">{transaction.timeOut || 'Not provided'}</div>
              </div>
              <div>
                <div className="detail-label">Processing Duration</div>
                <div className="detail-value">{transaction.processingDurationMinutes ? `${transaction.processingDurationMinutes} minutes` : 'Pending'}</div>
              </div>
              <div>
                <div className="detail-label">Status</div>
                <span className="status-badge" style={{ backgroundColor: statusColor }}>
                  {transaction.transactionStatus}
                </span>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
                  <CheckCircle2 className="icon-sm" style={{ color: '#580000' }} />
                </div>
                <h3>Documentary Compliance</h3>
              </div>
              <span className="status-badge" style={{ backgroundColor: '#1D9E75' }}>
                {transaction.complianceStatus || 'Complete'}
              </span>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Valid Student ID', status: 'Submitted', color: '#1D9E75' },
                { name: 'Enrollment Form', status: 'Submitted', color: '#1D9E75' },
                { name: 'Clearance', status: 'Submitted', color: '#1D9E75' },
              ].map((doc, index) => (
                <div key={index} className="compliance-row">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="icon-sm" style={{ color: '#1D9E75' }} />
                    <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                  </div>
                  <span className="text-xs font-medium" style={{ color: doc.color }}>{doc.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <h3 className="mb-3">Remarks</h3>
            <p>{transaction.remarks || 'No remarks provided.'}</p>
          </div>
        </div>

        <div className="detail-column">
          <div className="panel-card">
            <h3 className="mb-4">Timeline</h3>
            <div className="space-y-4">
              {[
                { action: 'Transaction Created', timestamp: 'May 10, 2026 - 09:15 AM', user: transaction.assignedStaff },
                { action: 'Documents Verified', timestamp: 'May 10, 2026 - 09:25 AM', user: transaction.assignedStaff },
                { action: 'Service Prepared', timestamp: 'May 10, 2026 - 09:40 AM', user: transaction.assignedStaff },
                { action: 'Transaction Completed', timestamp: 'May 10, 2026 - 09:45 AM', user: transaction.assignedStaff },
              ].map((event, index) => (
                <div key={index} className="timeline-row">
                  <div className="timeline-marker" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{event.action}</div>
                    <div className="text-xs text-gray-500 mt-1">{event.timestamp}</div>
                    <div className="text-xs text-gray-600 mt-0.5">by {event.user}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <h3 className="mb-3">Audit Trail</h3>
            <div className="space-y-2">
              <div>
                <div className="detail-label">Date Created</div>
                <div className="detail-value">{transaction.createdAt ? new Date(transaction.createdAt).toLocaleDateString() : 'N/A'}</div>
              </div>
              <div>
                <div className="detail-label">Last Updated</div>
                <div className="detail-value">{transaction.timeOut ? transaction.timeOut : 'N/A'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
