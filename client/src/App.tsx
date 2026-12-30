import { useEffect, useState } from "react";
import "./App.css";

function App() {
  type Health = { status: string };
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    let getStatus = async () => {
      try {
        const response = await fetch("/api/health");
        if (!response.ok) {
          throw new Error(`HTTP Error. Status: ${response.status}`);
        }
        const data: Health = await response.json();
        setStatus(data.status);
      } catch (error) {
        console.error("Failed to get status", error);
        setStatus("Can't reach the server. Please try again later.");
      }
    };
    getStatus();
  }, []);

  return (
    <>
      <section id="center">
        <div>{status}</div>
      </section>

      <div className="ticks"></div>
    </>
  );
}

export default App;
