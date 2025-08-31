import BlogCard from "../components/blogcard";

export default function Home() {
  const posts = [
    {
      date: "Apr 18, 2024",
      title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
      excerpt:
        "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold...",
    },
    {
      date: "Apr 05, 2024",
      title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
      excerpt:
        "Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation...",
    },
    {
      date: "Apr 03, 2024",
      title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
      excerpt:
        "FY24 brought us a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty’s 29%. It’s been a bit of a rollercoaster, especially these last few months...",
    },
    {
      date: "Mar 27, 2024",
      title: "A Small CAD for India, Yet Again",
      excerpt:
        "India’s Current Account Deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back. Why net of gold? It’s not really a current account import...",
    },
  ];

  return (
    <div className="ml-72 p-8">
      {/* Page Title */}
      <h1 className="text-2xl font-bold mb-6">Home</h1>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-5 border rounded-lg shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold mb-2">Get started</h3>
          <p className="text-sm text-gray-600">
            Read our getting started guide to get the most out of your subscription.
          </p>
        </div>
        <div className="p-5 border rounded-lg shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold mb-2">Community</h3>
          <p className="text-sm text-gray-600">
            Join the conversation on our exclusive community on Slack for premium subscribers.
          </p>
        </div>
        <div className="p-5 border rounded-lg shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold mb-2">Visit website</h3>
          <p className="text-sm text-gray-600">
            Keep up with our latest content on the website.
          </p>
        </div>
      </div>

      {/* Latest Posts */}
      <h2 className="text-xl font-bold mb-4">Latest Posts</h2>
      <div className="space-y-6">
        {posts.map((post, i) => (
          <BlogCard key={i} {...post} />
        ))}
      </div>
    </div>
  );
}
