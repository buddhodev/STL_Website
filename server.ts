import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { renderPhpSite } from "./server/phpEngine";

// Global transient state for connection logs
interface WebHookLog {
  id: string;
  timestamp: string;
  source: string;
  payloadType: string;
  data: any;
  status: "success" | "warning" | "error";
}

let syncLogs: WebHookLog[] = [
  {
    id: "log-initial",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    source: "IITI Main Campus Portal (PHP)",
    payloadType: "Bioreactor Calibration",
    data: { temperature: 30.0, pH: 6.8, oxygenFlow: 0.85, biomassYield: 14.2 },
    status: "success",
  },
  {
    id: "log-seed",
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    source: "LCA Secondary Client (HTML/JS)",
    payloadType: "Sustainability Metric Pull",
    data: { carbonFootprint: -1.25, renewableRatio: 0.88, paybackPeriod: 4.2 },
    status: "success",
  }
];

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // Essential Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  
  // Custom CORS headers to allow connection from other PHP/HTML local or public sites
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.sendStatus(200);
    } else {
      next();
    }
  });

  // Dedicated Route for serving index.php / standalone PHP site directly!
  app.get(["/index.php", "/php", "/php-site"], (req, res) => {
    const tab = (req.query.tab as string) || "people";
    const html = renderPhpSite(tab);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);
  });

  app.post("/index.php", (req, res) => {
    const tab = (req.query.tab as string) || "contact";
    const name = req.body.name || "";
    const feedbackMsg = name 
      ? `✓ Success! Your suggestion has been successfully compiled and routed to Prof. Ganti S. Murthy (ganti.murthy@iiti.ac.in).`
      : null;
    const html = renderPhpSite(tab, feedbackMsg);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);
  });

  // API Route: Get all sync logs & state
  app.get("/api/iiti-server", (req, res) => {
    res.json({
      status: "online",
      environment: "IIT Indore Campus Grid (Simulated)",
      endpoint: "/api/iiti-server",
      totalLogs: syncLogs.length,
      logs: syncLogs,
    });
  });

  // API Route: Let the external PHP / HTML clients post simulated or real bioreactor/LCA values
  app.post("/api/iiti-server", (req, res) => {
    const { source, payloadType, data } = req.body;
    
    if (!payloadType || !data) {
      return res.status(400).json({ 
        error: "Bad Request", 
        message: "Incoming packet must contain 'payloadType' and 'data' fields." 
      });
    }

    const newLog: WebHookLog = {
      id: "log-" + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      source: source || "External PHP Client",
      payloadType: payloadType,
      data: data,
      status: "success",
    };

    // Limit log storage to prevent memory overflow
    syncLogs = [newLog, ...syncLogs].slice(0, 50);

    res.status(201).json({
      message: "Packet successfully synchronized with IITI Core Repository",
      savedLog: newLog
    });
  });

  // Serve static assets directories directly in both dev and production
  app.use("/assets", express.static(path.join(process.cwd(), "assets")));
  app.use("/assets", express.static(path.join(process.cwd(), "public/assets")));

  // Serve static dist or mount Vite middleware
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode (Vite HMR/Middleware)...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode (Static Serving)...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[IITI SERVER] Running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("FATAL: Failed to start server", err);
});
