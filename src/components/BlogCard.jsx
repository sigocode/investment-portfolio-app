export default function BlogCard({ title, date, excerpt }) {
  return (
    <div className="border-b pb-4 mb-4">
      <p className="text-sm text-gray-500">{date}</p>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-600">{excerpt}</p>
      <a href="#" className="text-green-600 hover:underline">
        Read full post
      </a>
    </div>
  );
}
