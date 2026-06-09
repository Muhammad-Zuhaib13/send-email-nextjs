'use client';

import { useState } from 'react';

export default function EmailTest() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');

  const sendEmail = async () => {
    setLoading(true);
    setResponse('');

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Muhammad Zuhaib',
          email: 'test@example.com',
          message: 'Testing email from Next.js',
        }),
      });

      const data = await res.json();

      setResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      setResponse('Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <button
        onClick={sendEmail}
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        {loading ? 'Sending...' : 'Send Test Email'}
      </button>

      {response && (
        <pre className="mt-4 rounded bg-gray-100 p-4">
          {response}
        </pre>
      )}
    </div>
  );
}