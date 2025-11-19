import { Link } from 'react-router-dom';

export default function IndexPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-4">DreamWeave</h1>
      <p className="text-xl mb-8">Turn your dreams into generative art.</p>
      <div className="flex space-x-4">
        <Link to="/dashboard" className="px-6 py-2 bg-blue-600 rounded-md hover:bg-blue-700">
          Get Started
        </Link>
        <Link to="/pricing" className="px-6 py-2 bg-gray-700 rounded-md hover:bg-gray-800">
          Pricing
        </Link>
      </div>
      <div className="absolute bottom-4 right-4">
        <a href="https://twitter.com/intent/tweet?text=I'm%20building%20a%20startup%20that%20turns%20dreams%20into%20generative%20art.%20Check%20out%20the%20repo%3A%20%5Blink%20to%20your%20repo%5D" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white">
          Steal this idea
        </a>
      </div>
    </div>
  );
}
