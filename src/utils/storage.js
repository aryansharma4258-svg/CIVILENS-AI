export function saveReport(report) {
  try {
    const reports = getReports();
    reports.unshift(report);
    localStorage.setItem('civiclens_reports', JSON.stringify(reports));
    return true;
  } catch (error) {
    console.error('Failed to save report:', error);
    return false;
  }
}

export function getReports() {
  try {
    const data = localStorage.getItem('civiclens_reports');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get reports:', error);
    return [];
  }
}

export function getReportById(id) {
  const reports = getReports();
  return reports.find(r => r.id === id);
}

export function deleteReport(id) {
  try {
    const reports = getReports();
    const updated = reports.filter(r => r.id !== id);
    localStorage.setItem('civiclens_reports', JSON.stringify(updated));
    return true;
  } catch (error) {
    console.error('Failed to delete report:', error);
    return false;
  }
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
