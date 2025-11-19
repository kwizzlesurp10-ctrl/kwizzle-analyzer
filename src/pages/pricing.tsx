// @cursor: generate

export default function PricingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-4">Pricing</h1>
      <p className="text-xl mb-8">Choose a plan that works for you.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-gray-800 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Dreamer</h2>
          <p className="text-4xl font-bold mb-4">$0</p>
          <ul className="mb-8 space-y-2">
            <li>5 dream weaves per month</li>
            <li>Basic AI art styles</li>
          </ul>
          <button className="w-full px-6 py-2 bg-gray-700 rounded-md hover:bg-gray-800">
            Get Started
          </button>
        </div>
        <div className="p-8 bg-blue-600 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Visionary</h2>
          <p className="text-4xl font-bold mb-4">$10</p>
          <ul className="mb-8 space-y-2">
            <li>Unlimited dream weaves</li>
            <li>Premium AI art styles</li>
            <li>Advanced dream analysis</li>
          </ul>
          <button className="w-full px-6 py-2 bg-white text-blue-600 rounded-md hover:bg-gray-200">
            Get Started
          </button>
        </div>
        <div className="p-8 bg-gray-800 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Lucid</h2>
          <p className="text-4xl font-bold mb-4">$25</p>
          <ul className="mb-8 space-y-2">
            <li>All Visionary features</li>
            <li>Mint dream art as NFTs</li>
            <li>Personalized dream reports</li>
          </ul>
          <button className="w-full px-6 py-2 bg-gray-700 rounded-md hover:bg-gray-800">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
