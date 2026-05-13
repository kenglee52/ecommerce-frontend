const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR);
  },
  filename: function (req, file, cb) {
    // keep original extension, generate unique name
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-z0-9\-]/gi, '_');
    const name = `${base}_${Date.now()}${ext}`;
    cb(null, name);
  }
});

const upload = multer({ storage });

const app = express();
app.use(cors());

// serve uploaded files
app.use('/uploads', express.static(UPLOAD_DIR));

// upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const host = req.get('host');
  const protocol = req.protocol;
  const url = `${protocol}://${host}/uploads/${req.file.filename}`;
  res.json({ url });
});

const port = process.env.PORT || 9000;
app.listen(port, () => console.log(`Upload server listening on http://localhost:${port}`));
