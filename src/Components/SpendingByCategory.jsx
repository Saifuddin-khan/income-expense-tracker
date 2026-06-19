import { useContext } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { TransactionContext } from '../context/TransactionContext';

ChartJS.register(ArcElement, Tooltip, Legend);

function SpendingByCategory() {
  let { getExpensesByCategory } = useContext(TransactionContext);
  let expensesByCategory = getExpensesByCategory();

  let colors = [
    '#ef4444',
    '#f97316',
    '#eab308',
    '#84cc16',
    '#22c55e',
    '#10b981',
    '#14b8a6',
    '#06b6d4',
    '#0ea5e9',
    '#3b82f6',
    '#6366f1'
  ];

  let labels = Object.keys(expensesByCategory).map(cat => cat.charAt(0).toUpperCase() + cat.slice(1));
  let data = Object.values(expensesByCategory);

  let chartData = {
    labels: labels,
    datasets: [
      {
        data: data,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  let options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: {
            family: "'Inter', 'Segoe UI', system-ui",
            size: 13
          },
          padding: 15,
          usePointStyle: true
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let value = context.parsed;
            let total = context.dataset.data.reduce((a, b) => a + b, 0);
            let percentage = ((value / total) * 100).toFixed(1);
            return `₹${value.toFixed(2)} (${percentage}%)`;
          }
        }
      }
    }
  };

  return data.length > 0 ? (
    <Pie data={chartData} options={options} />
  ) : (
    <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
      No expense data yet. Add your first expense!
    </div>
  );
}

export default SpendingByCategory;
