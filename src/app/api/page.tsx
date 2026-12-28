type Endpoint = {
  method: "GET" | "POST" | "PUT" | "DELETE";
  url: string;
  description: string;
};

const endpoints: Endpoint[] = [
  {
    method: "GET",
    url: "/api/poems",
    description: "Retrieve a list of all poems.",
  },
  {
    method: "GET",
    url: "/api/poems/:id",
    description: "Retrieve a specific poem by its ID.",
  },
  {
    method: "GET",
    url: "/api/poems/:slug",
    description: "Retrieve a specific poem by its slug.",
  },
  {
    method: "POST",
    url: "/api/poems",
    description: "Create a new poem.",
  },
];

export default function Page() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">API Endpoints</h1>
      <ul className="space-y-4">
        {endpoints.map((endpoint, index) => (
          <li key={index} className="border p-4 rounded-lg shadow-sm">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm bg-gray-200 px-2 py-1 rounded">
                {endpoint.method}
              </span>
              <span className="font-semibold">{endpoint.url}</span>
            </div>
            <p className="mt-2 text-gray-600">{endpoint.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
