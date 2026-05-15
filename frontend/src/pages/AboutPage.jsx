import { Info, Users, Award, Code, Mail, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <h2>About OSASMS</h2>
          <p>Learn how the Office of Student Affairs and Services Management System supports PUP Caloocan operations.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Info className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>System Description</h3>
          </div>

          <div className="space-y-4 text-sm text-gray-700">
            <p>
              The <strong>Office of Student Affairs and Services Management System (OSASMS)</strong> is a comprehensive
              transaction logging and SLA monitoring platform designed specifically for the Polytechnic University
              of the Philippines - Caloocan Campus.
            </p>
            <p>
              This system digitally records and monitors internal student service transactions handled by the Office of
              Student Affairs and Services, allowing the university to measure actual service duration, monitor
              compliance with Citizen&apos;s Charter processing timelines, and generate performance reports for OPCR evaluation.
            </p>
            <p>
              OSASMS focuses on transaction logging where office personnel record the actual service execution by
              capturing time in, time out, assigned staff, service type, transaction status, and documentary compliance status.
            </p>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Award className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>Purpose of OSASMS</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="info-card">
              <div className="info-card-title">Transaction Logging</div>
              <div className="info-card-text">
                Digital recording of all student service transactions with timestamps and assigned personnel.
              </div>
            </div>
            <div className="info-card">
              <div className="info-card-title">SLA Compliance Monitoring</div>
              <div className="info-card-text">
                Track compliance with Citizen&apos;s Charter processing timelines and flag overdue transactions.
              </div>
            </div>
            <div className="info-card">
              <div className="info-card-title">Performance Reporting</div>
              <div className="info-card-text">
                Generate quarterly reports and performance analytics for OPCR evaluation.
              </div>
            </div>
            <div className="info-card">
              <div className="info-card-title">Documentary Compliance</div>
              <div className="info-card-text">
                Track document submission status and verification for each transaction.
              </div>
            </div>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Users className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>Development Team</h3>
          </div>

          <div className="text-center py-8">
            <div className="team-logo">PUP</div>
            <div className="text-lg font-semibold mb-2">Student System Team</div>
            <div className="text-sm text-gray-600 mb-4">Polytechnic University of the Philippines - Caloocan Campus</div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mt-6">
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">Ryan Donayre</div>
                <div className="text-xs text-gray-500">Lead Developer</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">Cedrick Asusula</div>
                <div className="text-xs text-gray-500">Developer</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">Rodbenedict Tablizo</div>
                <div className="text-xs text-gray-500">Developer</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">Mark Bellen</div>
                <div className="text-xs text-gray-500">Developer</div>
              </div>
            </div>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Code className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>System Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-semibold text-gray-600 mb-1">System Name</div>
              <div className="text-sm font-medium text-gray-900">Office of Student Affairs and Services Management System</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-600 mb-1">Acronym</div>
              <div className="text-sm font-medium text-gray-900">OSASMS</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-600 mb-1">Version</div>
              <div className="text-sm font-medium text-gray-900">1.0.0 (Sprint 1)</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-600 mb-1">Release Date</div>
              <div className="text-sm font-medium text-gray-900">May 2026</div>
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-semibold text-gray-600 mb-1">Institution</div>
              <div className="text-sm font-medium text-gray-900">Polytechnic University of the Philippines - Caloocan Campus</div>
            </div>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Mail className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>Contact Information</h3>
          </div>

          <div className="space-y-3">
            <div className="contact-row">
              <Mail className="icon-sm text-gray-400" />
              <div>
                <div className="text-xs font-semibold text-gray-600">Email</div>
                <div className="text-sm font-medium text-gray-900">osas@pup.edu.ph</div>
              </div>
            </div>

            <div className="contact-row">
              <Globe className="icon-sm text-gray-400" />
              <div>
                <div className="text-xs font-semibold text-gray-600">Website</div>
                <div className="text-sm font-medium text-gray-900">www.pup.edu.ph/caloocan</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center py-6">
          <p className="text-sm text-gray-600">Developed by PUPQC Students</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 Polytechnic University of the Philippines - Caloocan Campus. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
