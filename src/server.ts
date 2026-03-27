import express from 'express';
import noteRoutes from './routes/note.routes';

const app = express();
app.use(express.json());

app.use('/notes', noteRoutes);

const PORT = 3000;
const instanceId = Math.random().toString(36).substring(7);

app.use((req, res, next) => {
  console.log(`Instance ${instanceId} handling request`);
  next();
});


app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
