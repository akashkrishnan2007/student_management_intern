import '../styles/dashboard.css';

function DashboardCard({ icon: Icon, title, value, subtitle, color }) {
  return (
    <div className="dashboard-card">
      <div className="card-icon" style={{ backgroundColor: `${color}15` }}>
        <Icon size={28} style={{ color: color }} />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-value">{value}</p>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}

export default DashboardCard;
