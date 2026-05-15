import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, Eye, Edit, CheckCircle, Archive } from 'lucide-react';
import { fetchTransactions, updateTransaction } from '../api';

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [slaStatus, setSlaStatus] = useState('all');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFiltered, setIsFiltered] = useState(false);
  const navigate = useNavigate();

  const fetchData = async (query = {}) => {
    setLoading(true);
    try {
      const data = await fetchTransactions(query);
      setRows(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleReset = () => {
    setSearchQuery('');
    setDateFrom('');
    setDateTo('');
    setServiceFilter('all');
    setSlaStatus('all');
    setStatusFilter('all');
    setIsFiltered(false);
    fetchData();
  };

  const handleApplyFilters = () => {
    const payload = {
      studentName: searchQuery,
      serviceType: serviceFilter === 'all' ? '' : serviceFilter,
      slaStatus: slaStatus === 'all' ? '' : slaStatus,
      transactionStatus: statusFilter === 'all' ? '' : statusFilter,
      from: dateFrom,
      to: dateTo,
    };
    fetchData(payload);
    setIsFiltered(true);
  };

  const handleComplete = async (item) => {
    await updateTransaction(item.id, { transactionStatus: 'Completed' });
    fetchData();
  };

  return (
    <div>
      <h2 className="mb-6">Transaction Log Master List</h2>

      <div className="panel-card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-3">
            <label className="field-label">Search</label>
            <div className="relative">
              <Search className="search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by student name, number, or transaction ID"
                className="search-input"
              />
            </div>
          </div>

          

          

          <div>
            <label className="field-label">Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="For Review">For Review</option>
            </select>
          </div>

          <div className="md:col-span-6 flex justify-end gap-3 mt-2">
            <button type="button" className="secondary-button" onClick={handleReset}>
              Reset
            </button>
            <button type="button" className="primary-button" onClick={handleApplyFilters}>
              Apply Filters
            </button>
          </div>
        </div>

        {isFiltered && (
          <div className="filter-notice">
            <Filter className="icon-sm" />
            <span>Filters applied - Showing filtered results</span>
          </div>
        )}
      </div>

      <div className="panel-card overflow-hidden">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Student Name</th>
                <th>Service Type</th>
                <th>Assigned Staff</th>
                <th>Time In</th>
                <th>Time Out</th>
                <th>Status</th>
                <th>Compliance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="empty-note">Loading transactions…</td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan="9" className="empty-note">No transactions found.</td>
                </tr>
              ) : (
                rows.map((txn) => (
                  <tr key={txn.id}>
                    <td className="txn-id">{txn.transactionId}</td>
                    <td>
                      <div className="text-sm font-medium text-gray-900">{txn.studentName}</div>
                      <div className="text-xs text-gray-500">{txn.studentNumber}</div>
                    </td>
                    <td>{txn.serviceType}</td>
                    <td>{txn.assignedStaff}</td>
                    <td>{txn.timeIn ? new Date(txn.timeIn).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '-'}</td>
                    <td>{txn.timeOut ? new Date(txn.timeOut).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '-'}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: txn.transactionStatus === 'Completed' ? '#1D9E75' : '#BA7517' }}>
                        {txn.transactionStatus}
                      </span>
                    </td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: txn.complianceStatus === 'Compliant' ? '#1D9E75' : txn.complianceStatus === 'Pending' ? '#BA7517' : '#E24B4A' }}>
                        {txn.complianceStatus || 'Pending'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link to={`/transactions/${txn.id}`} className="action-button" title="View">
                          <Eye className="icon-sm" />
                        </Link>
                        <button type="button" className="action-button" title="Edit" onClick={() => navigate(`/transactions/${txn.id}`)}>
                          <Edit className="icon-sm" />
                        </button>
                        <button type="button" className="action-button" title="Complete" onClick={() => handleComplete(txn)}>
                          <CheckCircle className="icon-sm text-success" />
                        </button>
                        <button type="button" className="action-button" title="Archive">
                          <Archive className="icon-sm" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination-row">
          <div className="text-sm text-gray-600">
            Showing <span className="font-medium">1-5</span> of <span className="font-medium">{rows.length}</span> transactions
          </div>
          <div className="flex gap-2">
            <button className="secondary-button">Previous</button>
            <button className="primary-button">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
