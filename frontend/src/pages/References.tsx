export default function References() {
  return (
    <main style={{ padding: '48px 32px', textAlign: 'left', maxWidth: 760 }}>
      <h1 style={{ marginTop: 0 }}>เอกสารอ้างอิง Claude Code</h1>

      <section style={{ marginBottom: 48 }}>
        <h2>เริ่มต้นใช้งาน</h2>
        <RefLink
          href="https://code.claude.com/docs/en/overview"
          title="Overview"
          desc="ภาพรวมของ Claude Code — ทำอะไรได้บ้าง และทำงานอย่างไร"
        />
        <RefLink
          href="https://code.claude.com/docs/en/quickstart"
          title="Quickstart"
          desc="ติดตั้งและเริ่มใช้ Claude Code ในไม่กี่ขั้นตอน"
        />
      </section>

      <section style={{ marginBottom: 48 }}>
        <h2>ฟีเจอร์หลัก</h2>
        <RefLink
          href="https://code.claude.com/docs/en/hooks"
          title="Hooks"
          desc="รัน script อัตโนมัติที่จุดต่าง ๆ ใน lifecycle ของ session"
        />
        <RefLink
          href="https://code.claude.com/docs/en/memory"
          title="Memory"
          desc="ระบบ memory ที่ช่วยให้ Claude จำ context ข้าม session"
        />
        <RefLink
          href="https://code.claude.com/docs/en/settings"
          title="Settings"
          desc="ตั้งค่า Claude Code ระดับ user และ project"
        />
        <RefLink
          href="https://code.claude.com/docs/en/slash-commands"
          title="Slash Commands"
          desc="คำสั่งลัดที่พิมพ์ได้ใน prompt เช่น /compact, /context, /review"
        />
      </section>

      <section style={{ marginBottom: 48 }}>
        <h2>การเชื่อมต่อ</h2>
        <RefLink
          href="https://code.claude.com/docs/en/mcp"
          title="MCP (Model Context Protocol)"
          desc="เชื่อมต่อ Claude กับ tools และ data sources ภายนอกผ่าน MCP servers"
        />
        <RefLink
          href="https://code.claude.com/docs/en/vscode"
          title="VS Code Integration"
          desc="ใช้ Claude Code ใน VS Code ผ่าน extension อย่างเป็นทางการ"
        />
        <RefLink
          href="https://code.claude.com/docs/en/jetbrains"
          title="JetBrains Integration"
          desc="ใช้ Claude Code ใน IntelliJ, PyCharm, WebStorm และ IDE ในตระกูล JetBrains"
        />
      </section>

      <section style={{ marginBottom: 48 }}>
        <h2>ขั้นสูง</h2>
        <RefLink
          href="https://code.claude.com/docs/en/agent-sdk"
          title="Agent SDK"
          desc="สร้าง AI agents ด้วย TypeScript หรือ Python SDK"
        />
        <RefLink
          href="https://code.claude.com/docs/en/common-workflows"
          title="Common Workflows"
          desc="ตัวอย่าง workflow ที่ใช้บ่อย เช่น code review, refactoring, debugging"
        />
        <RefLink
          href="https://code.claude.com/docs/en/costs"
          title="Costs & Usage"
          desc="ทำความเข้าใจการใช้ token และวิธีลด cost"
        />
      </section>
    </main>
  )
}

interface RefLinkProps {
  href: string
  title: string
  desc: string
}

function RefLink({ href, title, desc }: RefLinkProps) {
  return (
    <div style={{ marginBottom: 20 }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 500, fontSize: 16 }}
      >
        {title} ↗
      </a>
      <p style={{ margin: '4px 0 0', color: 'var(--text)', fontSize: 14 }}>{desc}</p>
    </div>
  )
}
