---
name: lesson_compiler
description: นำข้อมูลจากการค้นคว้า (refs.md) ใน summary/<lesson>/.raws/ มาสร้างเป็นสื่อ Interactive Learning แบบหลายหน้า และแบบทดสอบ ใน summary/<lesson>/
---

# สกิลการสร้างสื่อการเรียนรู้แบบโต้ตอบ (Multi-page Interactive & Form Compiler)

คุณจะใช้สกิลนี้เมื่อต้องการแปลงข้อมูลเนื้อหาอ้างอิงที่ค้นหาและสรุปได้ใน `summary/<lesson>/.raws/refs.md` ให้กลายเป็นชุดสื่อการสอนแบบหลายหน้าสำเร็จรูปในโฟลเดอร์ปลายทาง `summary/<lesson>/`

## สิ่งที่ต้องสร้างในโฟลเดอร์ปลายทาง

### 1. โฟลเดอร์บทเรียนแบบหลายหน้า (`summary/<lesson>/lesson/`)
ให้สร้างโฟลเดอร์ `lesson/` ภายในประกอบไปด้วยไฟล์ HTML ที่เชื่อมโยงกันด้วย Sidebar Navigation ดังนี้:

* **`summary/<lesson>/lesson/index.html` (หน้าแรกสารบัญ):**
  * อ่านไฟล์ต้นแบบจาก [template_lesson_index.html](file:///c:/Projects/education/templates/template_lesson_index.html)
  * แสดงภาพรวมของบทเรียน วัตถุประสงค์หลัก และตารางแสดงการ์ดสารบัญเชื่อมโยงไปยังแต่ละบทเรียนย่อย (`topic1.html`, `topic2.html`, ...)
* **`summary/<lesson>/lesson/topic1.html`, `topic2.html`, ... (หน้าเนื้อหาย่อย):**
  * อ่านไฟล์ต้นแบบจาก [template_lesson_page.html](file:///c:/Projects/education/templates/template_lesson_page.html)
  * สร้างไฟล์แยกตามแต่ละหัวข้อย่อยที่มีในเค้าโครงการสอน
  * **สิ่งสำคัญในแต่ละหน้า:** ต้องมีส่วนแสดงผลจำลองเชิงโต้ตอบ (Interactive Simulation), แผนภาพกระบวนการ (Mermaid.js diagram), และปุ่มนำทางเปลี่ยนไปหน้าถัดไป/ย้อนกลับ

### 2. แบบทดสอบแบบโต้ตอบบนเว็บ (`summary/<lesson>/quiz.html`)
* อ่านไฟล์ต้นแบบที่ [template_quiz.html](file:///c:/Projects/education/templates/template_quiz.html)
* นำข้อมูลข้อสอบจริงไปเขียนทดแทนตัวแปร `quizData` ในรูปแบบของอาร์เรย์ JSON ให้ถูกต้องตามไวยากรณ์ แล้วบันทึกไฟล์ที่ `summary/<lesson>/quiz.html`

### 3. สคริปต์แบบทดสอบอัตโนมัติสำหรับ Google Form (`summary/<lesson>/create_quiz.gs`)
* สร้างไฟล์สคริปต์ Google Apps Script ไว้ที่ `summary/<lesson>/create_quiz.gs` โดยบรรจุชุดคำถาม ตัวเลือก และเฉลยอธิบายชุดเดียวกับใน `quiz.html` 100%

---

## ข้อกำหนดสำคัญเชิงคุณภาพ
1. **การเชื่อมโยงระบบนำทาง:** เมนู Sidebar ในไฟล์ `index.html` และทุกไฟล์ในโฟลเดอร์ `lesson/` ต้องมีลิงก์ชื่อไฟล์ตรงกัน และสามารถกดสลับไปมาได้อย่างสมบูรณ์
2. **เนื้อหาของข้อสอบต้องตรงกับสื่อการสอน 100%:** ห้ามนำเนื้อหาที่ไม่ได้สอนมาออกข้อสอบเด็ดขาด
3. **ห้ามใช้ Placeholder:** ข้อความทุกหน้าต้องเป็นเนื้อหาจริงเชิงวิชาการที่สมบูรณ์
