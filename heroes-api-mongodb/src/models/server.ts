import express, { Application, Request, Response } from "express";
import cors from "cors";

import { connectMongoDB } from "../database/mongoConnection";

// Routers
import heroesRouter from "../routes/heroes.route";
import moviesRouter from "../routes/movies.routes"; 
import protagonistRouter from "../routes/protagonist.routes"; 

class Server {
  private app: Application;
  private port: string | number;

  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;

    this.middlewares();
    this.routes();
    this.connectDB();

    // Health check
    this.app.get("/", (_req: Request, res: Response) => {
      res.json({ ok: true, message: "API running" });
    });
  }

  /**
   * Connect to MongoDB
   */
  async connectDB() {
    try {
      await connectMongoDB();
      console.log("MongoDB connection successful");
    } catch (error) {
      console.error("MongoDB connection failed", error);
    }
  }

  /**
   * All API routes
   */
  routes() {
    this.app.use("/api/heroes", heroesRouter);
    this.app.use("/api/movies", moviesRouter);
    this.app.use("/api/protagonists", protagonistRouter);
  }

  /**
   * Middlewares
   */
  middlewares() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.static("public"));
  }

  /**
   * Start server
   */
  listen() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}

export default Server;