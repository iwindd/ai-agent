# ข้อมูลอ้างอิง: Claude Code (Anthropic CLI)

## 1. Claude Code คืออะไร และความแตกต่างจาก Claude.ai
Claude Code คือเครื่องมือช่วยเขียนโค้ดที่ทำงานด้วยปัญญาประดิษฐ์ (Agentic AI Coding Tool) ซึ่งพัฒนาโดย Anthropic โดยออกแบบมาให้ทำงานประสานอยู่ในหน้าต่างคำสั่ง (Terminal) หรือ Command Line Interface (CLI) ของนักพัฒนาโดยตรง [1][2] แตกต่างจาก Claude.ai ทั่วไปที่เป็นหน้าต่างสนทนาผ่านเว็บแอปพลิเคชัน (Web-based Chat Interface) ตรงที่ Claude Code สามารถเข้าถึงแฟ้มข้อมูล (Local Files) ทำความเข้าใจโครงสร้างของโปรเจกต์ (Codebase) แก้ไขไฟล์ สั่งรันคำสั่งเทอร์มินัล และจัดการระบบควบคุมเวอร์ชัน (Version Control System) ได้ด้วยตนเองผ่านคำสั่งภาษาธรรมชาติ (Natural Language) [3][4]

## 2. วิธีการติดตั้งและความต้องการพื้นฐาน (Installation and Requirements)
สำหรับการติดตั้ง ผู้ใช้สามารถติดตั้งผ่านระบบจัดการแพ็กเกจ (Package Manager) อย่าง npm ได้ โดยเรียกใช้คำสั่ง:
```bash
npm i -g @anthropic-ai/claude-code
```
ทั้งนี้ ระบบจำเป็นต้องมีการติดตั้งสภาพแวดล้อมการทำงานของ Node.js (Node.js Environment) ไว้ล่วงหน้า [5] นอกจากการใช้ npm แล้ว ทาง Anthropic ยังรองรับการติดตั้งผ่านสคริปต์การติดตั้งโดยตรง (Installation Scripts) เช่นการใช้คำสั่ง `curl` สำหรับ macOS/Linux หรือ `irm` สำหรับ Windows PowerShell [6]

## 3. สิทธิ์การใช้งานและการเชื่อมต่อระบบ (Authentication, API Keys, Permissions)
เมื่อเรียกใช้งานครั้งแรก ผู้ใช้จะต้องทำการยืนยันตัวตน (Authentication) ระบบจะเปิดหน้าต่างเบราว์เซอร์เพื่อเชื่อมต่อกับบัญชีของ Anthropic (รองรับ Claude Pro, Team และ Enterprise) หรือผู้ให้บริการคลาวด์อื่น ๆ เช่น AWS Bedrock หรือ Google Cloud [7][8] 
ในส่วนของสิทธิ์การใช้งาน (Permissions) ในระดับองค์กร ผู้ดูแลระบบสามารถตั้งค่าการลงชื่อเข้าใช้แบบครั้งเดียว (Single Sign-On: SSO) และจัดการสิทธิ์ตามบทบาท (Role-based Permissions) ได้ [7] หากใช้งานในระบบอัตโนมัติ (เช่น GitHub Actions) แนะนำให้จัดการคีย์เชื่อมต่อ (API Keys) ผ่านระบบจัดเก็บความลับ (Secrets Management) แทนการฝังคีย์ไว้ในโค้ด [9]

## 4. คำสั่งพิเศษของระบบ (System Commands & Slash Commands)
ในการใช้งานแบบปฏิสัมพันธ์ (Interactive Session) Claude Code มีคำสั่งลัดที่ขึ้นต้นด้วยเครื่องหมายทับ (Slash Commands) เพื่อจัดการบริบทและกระบวนการทำงาน ได้แก่:
* **/help**: เรียกดูคู่มือการใช้งานและคำสั่งทั้งหมด [10]
* **/compact**: สรุปประวัติการสนทนา (Conversation History) เพื่อประหยัดพื้นที่บริบท (Context Space) โดยสามารถระบุเงื่อนไขเพิ่มเติมได้ (เช่น `/compact ข้อมูลที่ต้องการเก็บ`) [11][12]
* **/view**: ใช้สำหรับการตรวจสอบบริบท (Context) หรือดูรายละเอียดของเซสชันและประวัติการทำงาน [11]
* **/search**: ใช้สำหรับการค้นหาข้อมูลภายในโปรเจกต์หรือประวัติการสนทนา [13]
* **/bug**: ใช้สำหรับรายงานปัญหา (Bug Report) หรือวิเคราะห์ข้อผิดพลาดของระบบ [10]
* **/test**: สั่งรันกระบวนการทดสอบ (Test Workflows) หรือตรวจสอบความถูกต้องของโค้ดที่มีการเปลี่ยนแปลง [11]

## 5. การใช้งานในโหมดต่าง ๆ (Interactive Mode vs. One-off Command Mode)
* **Interactive Mode**: เป็นโหมดการทำงานมาตรฐานเมื่อพิมพ์คำสั่ง `claude` ระบบจะสร้างเซสชันที่มีสถานะ (Stateful Session) ซึ่งจะจดจำบริบท การแก้ไขไฟล์ และการสนทนาอย่างต่อเนื่อง [14]
* **One-off Command Mode**: การใช้งานแบบสั่งการครั้งเดียว (Print Mode) สามารถทำได้โดยใช้แฟล็ก `-p` (เช่น `claude -p "คำสั่ง"`) เหมาะสำหรับการเขียนสคริปต์ (Scripting) การถาม-ตอบสั้น ๆ หรือการนำไปใช้ในกระบวนการ CI/CD (Continuous Integration/Continuous Deployment) โดยไม่ต้องการให้บันทึกสถานะการสนทนา [15]

## 6. การควบคุมความปลอดภัยและขอบเขต (Security Boundary, Permission Approval, Cost Safety)
* **Permission Approval**: ระบบต้องการให้ผู้ใช้ตรวจสอบและอนุมัติ (Review and Approve) คำสั่งหรือการแก้ไขโค้ดทุกครั้งก่อนที่จะดำเนินการจริง [16] ผู้ใช้สามารถสลับโหมดการขออนุญาต (Permission Modes) เช่น อนุมัติอัตโนมัติ (Auto-accept) ด้วยการกด Shift+Tab [17]
* **Security Boundary**: หากทำงานในระบบคลาวด์ การทำงานจะถูกจำกัดอยู่ในเครื่องเสมือนที่แยกตัวออกมา (Isolated Virtual Machines) มีการจำกัดการเข้าถึงเครือข่ายและเก็บบันทึกการทำงาน (Audit Logging) อย่างรัดกุม [16]
* **Cost Safety**: ผู้ใช้สามารถใช้คำสั่ง `/context` เพื่อตรวจสอบปริมาณการใช้โทเค็น (Token Usage) ป้องกันไม่ให้เสียค่าใช้จ่ายเกินขอบเขตที่กำหนด [11]

## 7. การทำงานร่วมกับ Git (Git Integration)
Claude Code มีการทำงานร่วมกับ Git อย่างแนบเนียน (Native Git Support) โดยจะเรียกใช้คำสั่ง `git` ในระบบของผู้ใช้โดยตรง [18]
* **Auto Commit & Git Diff**: สามารถอ่านการเปลี่ยนแปลง (Diffs) สร้างข้อความกำกับการคอมมิต (Commit Messages) อัตโนมัติ และช่วยแก้ไขความขัดแย้งในการรวมโค้ด (Merge Conflicts) ได้ผ่านคำสั่งภาษาธรรมชาติ [18]
* **Edit Branch**: สามารถจัดการแก้ไขสาขา (Branch) และปกป้องสาขาหลัก (Protected Branches) โดยจำกัดให้กระทำการใด ๆ (เช่น `push`) เฉพาะบนสาขาปัจจุบัน (Current Working Branch) เพื่อป้องกันความผิดพลาด [16]

---

## รายการอ้างอิง (References)
[1] Anthropic, "Claude Code," anthropic.com. [Online].
[2] GitHub, "Claude Code," github.com. [Online].
[3] Medium, "Claude Code Capabilities," medium.com. [Online].
[4] Blake Crosley, "Claude Code Interactive," blakecrosley.com. [Online].
[5] npmjs, "@anthropic-ai/claude-code," npmjs.com. [Online].
[6] AI Berm, "Installing Claude Code," aiberm.com. [Online].
[7] Claude.com, "Authentication and Setup," claude.com. [Online].
[8] Anthropic Docs, "Claude Code Enterprise Setup," docs.anthropic.com. [Online].
[9] Claude.com, "GitHub Actions and Security," claude.com. [Online].
[10] PlayWithAI, "Claude Code Slash Commands," playwithai.fun. [Online].
[11] Blake Crosley, "Claude Code /compact and /view," blakecrosley.com. [Online].
[12] Tim Dietrich, "Using /compact in Claude Code," timdietrich.me. [Online].
[13] GitHub, "Claude Code /search command," github.com. [Online].
[14] Claude.com, "Interactive Mode in Claude Code," claude.com. [Online].
[15] Dev.to, "Claude Code One-off Mode," dev.to. [Online].
[16] Claude.com, "Claude Code Security Practices," claude.com. [Online].
[17] YouTube, "Claude Code Permissions," youtube.com. [Online].
[18] DeployHQ, "Claude Code Git Integration," deployhq.com. [Online].
