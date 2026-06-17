import PropTypes from 'prop-types';

/**
 * StatCard – A reusable admin dashboard stat tile.
 *
 * @param {object} props
 * @param {string} props.icon  - Emoji or string icon to display.
 * @param {string} props.label - Descriptive label shown below the value.
 * @param {number} props.value - Numeric stat value.
 * @param {string} props.color - Tailwind background class for the icon circle (e.g. 'bg-indigo-100').
 */
function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div
        className={`w-12 h-12 ${color} rounded-full flex items-center justify-center text-2xl`}
      >
        {icon}
      </div>
      <p className="text-3xl font-bold text-slate-800 mt-3">{value}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}

StatCard.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
};

export default StatCard;
