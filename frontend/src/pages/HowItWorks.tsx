import { Link } from 'react-router-dom'

export default function HowItWorks() {
  return (
    <main style={{ padding: '48px 32px', textAlign: 'left', maxWidth: 760 }}>
      <h1 style={{ marginTop: 0 }}>Claude Code ทำงานอย่างไร</h1>

      <section style={{ marginBottom: 48 }}>
        <h2>Context Window</h2>
        <p style={{ marginBottom: 12 }}>
          Claude มองเห็นได้แค่สิ่งที่อยู่ใน context window ปัจจุบัน — เหมือนหน้าต่างที่เลื่อนไปได้
          ถ้า conversation ยาวเกิน Claude จะลืมส่วนต้น
        </p>
        <p>
          ตรวจสอบการใช้งาน context ได้ด้วยคำสั่ง{' '}
          <code>/context</code> — จะแสดงว่า system prompt, tools,
          และ messages แต่ละอย่างใช้ token เท่าไร
        </p>
      </section>

      <section style={{ marginBottom: 48 }}>
        <h2>Limits</h2>
        <p>
          Claude Code มี usage limits ดูและแก้ไขได้ที่หน้า{' '}
          <Link to="/config" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
            /config
          </Link>
          {' '}— ปรับ model, thinking mode, และค่าอื่น ๆ ได้จากที่นั่น
        </p>
      </section>

      <section style={{ marginBottom: 48 }}>
        <h2>User vs Project Level Settings</h2>
        <p style={{ marginBottom: 16 }}>
          Claude Code มี 2 ระดับ settings — Project level จะ override User level เสมอ
        </p>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 16,
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>ระดับ</th>
              <th style={thStyle}>ที่อยู่</th>
              <th style={thStyle}>ใช้กับ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>User</td>
              <td style={tdStyle}><code>~/.claude/</code></td>
              <td style={tdStyle}>ทุก project ของคุณ</td>
            </tr>
            <tr>
              <td style={tdStyle}>Project</td>
              <td style={tdStyle}><code>.claude/</code> ใน project folder</td>
              <td style={tdStyle}>เฉพาะ project นี้</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={{ marginBottom: 48 }}>
        <h2>Memory System</h2>
        <p>
          Claude จำข้อมูลข้าม sessions ด้วย memory files ที่เก็บไว้ใน{' '}
          <code>.claude/memory/</code> — ช่วยให้ Claude จำ context,
          preferences, และข้อมูลสำคัญของ project ได้แม้จะเริ่ม session ใหม่
          คุณจะได้เรียนรายละเอียดใน Chapter 10 เรื่อง Hooks
        </p>
      </section>
    </main>
  )
}

const thStyle: React.CSSProperties = {
  padding: '10px 14px',
  borderBottom: '2px solid var(--border)',
  color: 'var(--text-h)',
  fontWeight: 500,
  textAlign: 'left',
}

const tdStyle: React.CSSProperties = {
  padding: '10px 14px',
  borderBottom: '1px solid var(--border)',
  color: 'var(--text)',
}
