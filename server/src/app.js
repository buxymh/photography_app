import express from 'express';
import cors from 'cors';
import photosRouter from './routes/photos.routes.js';
import usersRouter from './routes/users.routes.js';
import commentsRouter from './routes/comments.routes.js';
import likesRouter from './routes/likes.routes.js';
import albumsRouter from './routes/albums.routes.js';
import categoriesRouter from './routes/categories.routes.js';
import notificationsRouter from './routes/notifications.routes.js';
import reportsRouter from './routes/reports.routes.js';
import albumInvitationRoutes from "./routes/albumInvitations.routes.js";
import authRouter from "./routes/auth.routes.js";
import { apiLimiter } from "./middleware/rateLimit.middleware.js";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

const app = express();
app.set('trust proxy', 1);

app.use(
  cors({
    //origin: "http://localhost:5173",
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(apiLimiter);
app.use(cookieParser());
app.use(express.json());
app.get('/', (req, res) => {res.json({ message: 'rana khdamin'});} );
app.use('/photos', photosRouter);
app.use('/users', usersRouter);
app.use('/comments', commentsRouter);
app.use('/likes', likesRouter);
app.use('/albums', albumsRouter);
app.use('/categories', categoriesRouter);
app.use('/notifications', notificationsRouter);
app.use('/reports', reportsRouter);
app.use('/album-invitations', albumInvitationRoutes);
app.use('/auth', authRouter);

app.use(errorMiddleware);

export default app;
