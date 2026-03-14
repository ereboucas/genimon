var express = require('express');
var path = require('path');
var { MongoClient } = require('mongodb');
var morgan = require('morgan');
var cookieParser = require('cookie-parser');
var session = require('express-session');
var favicon = require('serve-favicon');

var app = express();
var port = process.env.PORT || 3000;
var mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017';

var client = new MongoClient(mongoUrl);
var db;

async function start() {
  await client.connect();
  db = client.db('genimon');
  console.log('Connected to genimon database');

  app.listen(port, function () {
    console.log('Express server listening on port ' + port);
  });
}

app.set('port', port);
app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser('mongeni'));
app.use(session({ secret: 'mongeni', resave: false, saveUninitialized: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/cells/:map_name', async function (req, res) {
  var cells = db.collection('cells');
  var item = await cells.findOne({ map_name: req.params.map_name });
  res.send(item.cells);
});

app.post('/cells/:map_name', async function (req, res) {
  var cells = db.collection('cells');
  await cells.updateOne(
    { map_name: req.params.map_name },
    { $set: { map_name: req.params.map_name, cells: req.body.cells } },
    { upsert: true }
  );
  console.log('cells saved');
  res.send('ok');
});

app.get('/maps/:map_name', function (req, res) {
  res.sendFile(path.join(__dirname, 'public', 'maps', req.params.map_name, 'config.json'));
});

app.post('/maps/:map_name', function (req, res) {
  console.log('post');
});

start().catch(function (err) {
  console.error('Failed to start:', err);
  process.exit(1);
});
