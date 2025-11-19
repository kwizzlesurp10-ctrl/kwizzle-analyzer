// @cursor: generate

import { useState } from 'react';
// import { trpc } from '../lib/trpc';

export default function DashboardPage() {
  const [dream, setDream] = useState('');
  // const createDream = trpc.dreams.create.useMutation();
  // const { data: dreams } = trpc.dreams.list.useQuery();
  const dreams: Array<{ id: string; text: string }> = [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // createDream.mutate({ text: dream });
    console.log('Dream:', dream);
    setDream('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-8">Dream Journal</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mb-8">
        <textarea
          value={dream}
          onChange={(e) => setDream(e.target.value)}
          placeholder="What did you dream about?"
          className="w-full p-4 bg-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
          rows={6}
        />
        <button type="submit" className="w-full mt-4 px-6 py-2 bg-blue-600 rounded-md hover:bg-blue-700">
          Weave Dream
        </button>
      </form>
      <div className="w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4">Past Dreams</h2>
        <div className="space-y-4">
          {dreams?.map((d: { id: string; text: string }) => (
            <div key={d.id} className="p-4 bg-gray-800 rounded-md">
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}