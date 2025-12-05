export function TrendingList() {
  // In a real implementation, this would fetch trending articles
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold mb-4">Trending Now</h3>
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="border-b pb-3 last:border-0">
            <div className="flex gap-3">
              <span className="text-2xl font-bold text-gray-300">{i}</span>
              <div>
                <h4 className="font-semibold text-sm hover:text-primary-600 cursor-pointer">
                  Trending article title goes here
                </h4>
                <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
