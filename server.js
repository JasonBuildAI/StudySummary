const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bodyParser = require('body-parser');
const config = require('./config');
const path = require('path');

const app = express();
const PORT = config.server.port;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

let pool;

async function initDB() {
  pool = mysql.createPool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  const connection = await pool.getConnection();
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.db.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    connection.release();
    
    pool = mysql.createPool({
      ...config.db,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS study_records (
        id INT AUTO_INCREMENT PRIMARY KEY,
        date DATE NOT NULL UNIQUE,
        study_time DECIMAL(4, 2) NOT NULL,
        content TEXT NOT NULL,
        self_criticism TEXT,
        personal_progress TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_date (date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('数据库初始化成功');
  } catch (err) {
    console.error('数据库初始化失败:', err);
  }
}

app.get('/api/records', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM study_records ORDER BY date DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/records/:date', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM study_records WHERE date = ?', [req.params.date]);
    if (rows.length === 0) {
      res.status(404).json({ error: '记录不存在' });
    } else {
      res.json(rows[0]);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/records', async (req, res) => {
  const { date, study_time, content, self_criticism, personal_progress } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO study_records (date, study_time, content, self_criticism, personal_progress) VALUES (?, ?, ?, ?, ?)',
      [date, study_time, content, self_criticism, personal_progress]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: '该日期的记录已存在' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

app.put('/api/records/:id', async (req, res) => {
  const { date, study_time, content, self_criticism, personal_progress } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE study_records SET date = ?, study_time = ?, content = ?, self_criticism = ?, personal_progress = ? WHERE id = ?',
      [date, study_time, content, self_criticism, personal_progress, req.params.id]
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ error: '记录不存在' });
    } else {
      res.json({ id: req.params.id, ...req.body });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/records/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM study_records WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      res.status(404).json({ error: '记录不存在' });
    } else {
      res.json({ message: '删除成功' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, async () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  await initDB();
});
