const mysql = require('mysql2/promise');

async function checkRecords() {
  const pool = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'root123',
    database: 'study_summary'
  });

  const [rows] = await pool.query('SELECT * FROM study_records ORDER BY date DESC');
  console.log('记录数量:', rows.length);
  console.log('记录内容:');
  console.log(JSON.stringify(rows, null, 2));
  
  await pool.end();
}

checkRecords().catch(console.error);
