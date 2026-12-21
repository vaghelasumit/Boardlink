import { useEffect, useState } from 'react';
import { API_URL } from './config/appConfig.js';

// Sample boards shown as placeholders for Task 1.
// Real hardware access will be added in future tasks.
const sampleBoards = [
  { name: 'ESP32 DevKit V1', chip: 'Xtensa LX6', status: 'Not connected' },
  { name: 'Arduino Uno R3', chip: 'ATmega328P', status: 'Not connected' },
  { name: 'STM32 Nucleo-64', chip: 'ARM Cortex-M4', status: 'Not connected' },
];

function StatusBadge({ status }) {
  if (status === 'loading') {
    return (
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
        Checking...
      </span>
    );
  }

  if (status === 'ok') {
    return (
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
        Connected
      </span>
    );
  }

  return (
    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-800">
      Unavailable
    </span>
  );
}

export default function App() {
  const [apiStatus, setApiStatus] = useState('loading');
  const [apiMessage, setApiMessage] = useState('Checking backend API...');

  const [dbStatus, setDbStatus] = useState('loading');
  const [dbMessage, setDbMessage] = useState('Checking MongoDB connection...');

  async function checkHealth() {
    setApiStatus('loading');
    setApiMessage('Checking backend API...');
    setDbStatus('loading');
    setDbMessage('Checking MongoDB connection...');

    // 1. Check Express backend API
    try {
      const response = await fetch(`${API_URL}/api/health`);
      if (!response.ok) {
        throw new Error('API request failed');
      }
      const data = await response.json();
      setApiStatus('ok');
      setApiMessage(`${data.service} is running (status: ${data.status}).`);
    } catch {
      setApiStatus('error');
      setApiMessage(`Cannot reach backend API at ${API_URL}.`);
    }

    // 2. Check MongoDB database connection
    try {
      const response = await fetch(`${API_URL}/api/db-health`);
      const data = await response.json();
      if (!response.ok) {
        setDbStatus('error');
        setDbMessage(data.message || 'MongoDB is currently unavailable.');
      } else {
        setDbStatus('ok');
        setDbMessage(`MongoDB status: ${data.database}.`);
      }
    } catch {
      setDbStatus('error');
      setDbMessage('Cannot check MongoDB because backend API is unreachable.');
    }
  }

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">BoardLink</h1>
            <p className="text-sm text-slate-600">
              Remote Microcontroller Development Board Platform — Task 1
            </p>
          </div>

          <button
            type="button"
            onClick={checkHealth}
            className="cursor-pointer rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Refresh Status
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8">
        {/* System Health Section */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-900">System Status</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">Backend API</h3>
                <StatusBadge status={apiStatus} />
              </div>
              <p className="mt-2 text-sm text-slate-600">{apiMessage}</p>
              <p className="mt-3 font-mono text-xs text-slate-500">
                GET {API_URL}/api/health
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">MongoDB Database</h3>
                <StatusBadge status={dbStatus} />
              </div>
              <p className="mt-2 text-sm text-slate-600">{dbMessage}</p>
              <p className="mt-3 font-mono text-xs text-slate-500">
                GET {API_URL}/api/db-health
              </p>
            </div>
          </div>
        </section>

        {/* Development Boards Section */}
        <section>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Development Boards</h2>
          <p className="mb-4 text-sm text-slate-600">
            Placeholder list for Task 1. Physical board control will be implemented in later tasks.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sampleBoards.map((board) => (
              <div
                key={board.name}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <h3 className="text-sm font-semibold text-slate-900">{board.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{board.chip}</p>
                <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {board.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <span>BoardLink — Development Environment (Task 1)</span>
          <span className="font-mono">API: {API_URL}</span>
        </div>
      </footer>
    </div>
  );
}
