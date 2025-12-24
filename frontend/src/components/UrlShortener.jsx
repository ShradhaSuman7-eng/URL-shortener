import { useState, useEffect } from "react";

export default function UrlShortener() {
  const [url, setUrl] = useState("");
  const [urls, setUrls] = useState([]);
  const API = import.meta.env.VITE_API;
  // Load URLs
  useEffect(() => {
    fetch(`${API}/`)
      .then((res) => res.json())
      .then((data) => setUrls(data));
  }, []);

  const createUrl = async () => {
    const res = await fetch(`${API}/shorten`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl: url }),
    });

    const data = await res.json();
    setUrls((prev) => [...prev, data]);
    setUrl("");
  };

  const deleteUrl = async (code) => {
    await fetch(`${API}/${code}`, { method: "DELETE" });
    setUrls(urls.filter((u) => u.shortCode !== code));
  };

  return (
    <div className="flex flex-col gap-5  ">
      <div className="">
        <div className="bg-blue-200 h-24 w-full flex justify-center items-center">
          <h2 className="text-center text-4xl font-bold">URL Shortener</h2>
        </div>

        <div className="flex justify-center items-center m-12">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL"
            className=" w-[300px] border py-0.5"
          />
          <button
            className="border px-8 py-0.5 rounded-r-2xl"
            onClick={createUrl}
          >
            Shorten
          </button>
        </div>
      </div>

      <div className="border  ">
        <div className="flex justify-center items-center text-2xl font-medium">
          <h3>All URLs</h3>
        </div>
        <ul className="px-44 py-">
          {urls.map((url) => (
            <li
              className="flex justify-around px-4 py-0.5 bg-blue-200 my-4"
              key={url.shortCode}
            >
              {url.longUrl} →
              <a href={url.shortUrl} target="_blank" rel="noopener noreferrer">
                {url.shortUrl}
              </a>
              <button
                className="border px-4"
                onClick={() => deleteUrl(url.shortCode)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
