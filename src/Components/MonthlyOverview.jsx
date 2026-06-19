import { useContext } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { TransactionContext } from '../context/TransactionContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function MonthlyOverview() {
  let { getMonthlyIncome, getMonthlyExpense, transactions } = useContext(TransactionContext);

  let monthlyIncome = getMonthlyIncome();
  let monthlyExpense = getMonthlyExpense();

  let currentDate = new Date();
  let currentMonth = currentDate.toLocaleString('default', { month: 'short', year: 'numeric' });

  let chartData = {
    labels: [currentMonth],
    datasets: [
      {
        label: 'Income',
        data: [monthlyIncome],
        backgroundColor: '#10b981',
        borderRadius: 8,
        borderSkipped: false
      },
      {
        label: 'Expenses',
        data: [monthlyExpense],
        backgroundColor: '#ef4444',
        borderRadius: 8,
        borderSkipped: false
      }
    ]
  };

  let options = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: 'y',
    plugins: {
      legend: {
        position: 'top',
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
            return context.dataset.label + ': ₹' + context.parsed.x.toFixed(2);
          }
        }
      }
    },
    scales: {
      x: {
        stacked: false,
        ticks: {
          font: {
            family: "'Inter', 'Segoe UI', system-ui",
            size: 12
          },
          callback: function(value) {
            return '₹' + value.toFixed(0);
          }
        }
      },
      y: {
        stacked: false,
        ticks: {
          font: {
            family: "'Inter', 'Segoe UI', system-ui",
            size: 12
          }
        }
      }
    }
  };

  return transactions.length > 0 ? (
    <Bar data={chartData} options={options} />
  ) : (
    <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
      No transaction data yet. Add your first transaction!
    </div>
  );
}

export default MonthlyOverview;
