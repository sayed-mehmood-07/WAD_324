import express from 'express';
import path from 'path';
import { MongoClient, ObjectId } from 'mongodb';
import 'dotenv/config';

const app = express();

const publicpath = path.resolve('./public');
app.use(express.static(publicpath));

app.set('view engine', 'ejs');

const dbName = process.env.DB_NAME;
const collectionName = process.env.COLLECTION_NAME;
const url = process.env.MONGODB_URI;
const port = Number(process.env.PORT) || 3200;
const client = new MongoClient(url);

const connection = async () => {
  await client.connect();
  return client.db(dbName);
};

app.use(express.urlencoded({ extended: false }));


app.get('/', async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.find().toArray();
  console.log(result);

  res.render('list', { result });
});

app.get('/add', (req, res) => {
  res.render('add');
});

app.get('/update', (req, res) => {
  res.redirect('/');
});

app.post("/update", async (req, res) => {
  res.redirect("/");
});

app.post("/add", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.insertOne(req.body);

  if (result) {
    return res.redirect("/");
  }

  return res.redirect("/add");
});

app.get("/delete/:id", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });

  if (result.deletedCount > 0) {
    return res.redirect("/");
  }

  return res.send("/some error occurred");
});

app.get("/update/:id", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.findOne({ _id: new ObjectId(req.params.id) });

  if (result) {
    return res.render("update", { result });
  }

  return res.send("/some error occurred");
});

app.post("/update/:id", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const filter = { _id: new ObjectId(req.params.id) };
  const updatedata = {
    $set: {
      title: req.body.title,
      description: req.body.description
    }
  };
  const result = await collection.updateOne(filter, updatedata);

  if (result.matchedCount > 0) {
    return res.redirect("/");
  }

  return res.send("/some error occurred");
});

app.post("/multi-delete", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const selectedTask = req.body.selectedTask;

  if (!selectedTask) {
    return res.redirect("/");
  }

  const selectedIds = Array.isArray(selectedTask)
    ? selectedTask.map(id => new ObjectId(id))
    : [new ObjectId(selectedTask)];

  const result = await collection.deleteMany({
    _id: { $in: selectedIds }
  });

  if (result.deletedCount > 0) {
    return res.redirect("/");
  }

  return res.send("/some error occurred");
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
