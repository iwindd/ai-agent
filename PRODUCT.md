# สเปกโครงการและทิศทางของ Workspace (PRODUCT.md)

Workspace นี้จัดทำขึ้นเพื่อเป็น **"แพลตฟอร์มการพัฒนาสื่อการสอนยุคใหม่ (Next-Generation Educational Material Builder)"** ที่เปลี่ยนการสอนแบบดั้งเดิมให้กลายเป็น **สื่อการเรียนรู้เชิงตอบโต้แบบหลายหน้า (Multi-page Interactive Web App)** และแบบประเมินผลอัตโนมัติ โดยเน้นการตีกรอบและวางแผนร่วมกับผู้เชี่ยวชาญก่อนเริ่มต้นสร้างสื่อ

---

## 🎯 วิสัยทัศน์และเป้าหมายหลัก (Vision & Objectives)

1. **Pre-Research Scoping (สัมภาษณ์ตีกรอบและผลลัพธ์ด้วย Interactive Modal):** AI สวมบทบาทเป็นผู้เชี่ยวชาญประจำวิชา เสนอแผนการเรียนรู้เป็นขั้นตอน (Step-by-step Syllabus) และเรียกใช้เครื่องมือ `ask_question` เพื่อสอบถามสโคประดับชั้น หัวข้อย่อย รวมถึงตัวเลือกสื่อการสอนที่ต้องการจะสร้าง (Lesson Docs, Quiz Test หรือ Slides Presentation) ก่อนเริ่มสืบค้น


2. **Multi-page Active Learning (เรียนรู้แบบหลายหน้าแยกสารบัญ):** เลิกใช้สไลด์นำเสนอหน้าเดียว แต่จัดโครงสร้างเป็นโฟลเดอร์บทเรียน (`lesson/`) ที่มีหน้าสารบัญหลัก (`index.html`) และหน้าเนื้อหาย่อยแยกกัน พร้อมแถบนำทาง (Sidebar Navigation) และส่วนจำลองกระบวนการทำงาน (Interactive Simulation / Mermaid.js)
3. **Explicit Source Traceability (การลงอ้างอิงราย URL ชัดเจน):** บอทวิจัยจะทำการสืบค้นอย่างน้อย 5-10 เว็บไซต์ และลงรายการ URL อ้างอิงทีละรายการในไฟล์ `refs.md` เพื่อความโปร่งใสทางวิชาการ
4. **Zero-Setup Quiz Automation (สร้างข้อสอบง่ายใน 1 คลิก):** แปลงชุดข้อสอบเดียวกันให้เป็นสคริปต์ Google Apps Script (`create_quiz.gs`) ให้ครูนำไปกดสร้าง Google Form Quiz พร้อมเฉลยได้ทันที
5. **100% Content & Assessment Alignment:** เนื้อหาข้อสอบใน `quiz.html` และ `create_quiz.gs` ต้องสามารถค้นหาคำตอบเจอได้จากในบทเรียน 100%

---

## 🔄 แผนผังขั้นตอนการทำงาน (Workflow Pipeline)

```mermaid
graph TD
    A[ครูระบุหัวข้อวิชาในแชท] --> B[AI สวมบทผู้เชี่ยวชาญ เสนอแผนการสอน step-by-step]
    B --> C[AI สัมภาษณ์/Grill ครูและเลือก Deliverables ผ่าน ask_question]
    C --> D[Subagent: deep_researcher ค้นหา 5-10 เว็บ]
    D --> E[บันทึกสรุป + ระบุ URL ใน .raws/refs.md]
    E --> F[Subagent: interactive_lesson_creator คอมไพล์สื่อตามที่เลือก]
    F -->|เลือก Lesson Docs| G1[สร้างโฟลเดอร์ lesson/index.html + หน้าย่อย]
    F -->|เลือก Quiz Test| G2[สร้าง quiz.html + create_quiz.gs]
    F -->|เลือก Slides| G3[สร้าง presentation.html แบบ slider เดี่ยว]
    
    style A fill:#4f46e5,stroke:#312e81,color:#fff
    style C fill:#d97706,stroke:#78350f,color:#fff
    style E fill:#0f766e,stroke:#115e59,color:#fff
    style G1 fill:#16a34a,stroke:#14532d,color:#fff
    style G2 fill:#16a34a,stroke:#14532d,color:#fff
    style G3 fill:#16a34a,stroke:#14532d,color:#fff
```


---

## 📂 โครงสร้างมาตรฐานของ Workspace

```
c:/Projects/education/
├── summary/
│   └── <ชื่อบทเรียน>/
│       ├── .raws/
│       │   └── refs.md               # รายการอ้างอิงแยก URL ชัดเจน
│       ├── lesson/                   # โฟลเดอร์บทเรียนแบบหลายหน้า
│       │   ├── index.html            # หน้าสารบัญและวัตถุประสงค์
│       │   ├── topic1.html           # หน้าบทเรียนย่อยที่ 1
│       │   ├── topic2.html           # หน้าบทเรียนย่อยที่ 2
│       │   └── ...
│       ├── quiz.html                 # แบบทดสอบ Interactive บนเว็บ
│       └── create_quiz.gs            # สคริปต์สร้าง Google Form อัตโนมัติ
├── templates/
│   ├── template_lesson_index.html    # ต้นแบบหน้าสารบัญ
│   ├── template_lesson_page.html     # ต้นแบบหน้าบทเรียนย่อย
│   └── template_quiz.html            # ต้นแบบแบบทดสอบ
└── .agents/
    ├── AGENTS.md                     # กฎและบทบาทหลักของ AI
    └── skills/
        └── lesson_compiler/
            └── SKILL.md
```

---

## 🛠️ รายละเอียดสเปกของสื่อการสอน (Output Specifications)

### 1. Multi-page Lesson Directory (`lesson/`)
* **`index.html`:** มีฮีโร่แบนเนอร์แสดงชื่อวิชา คำอธิบายภาพรวม วัตถุประสงค์ และตารางการ์ดเมนูเชื่อมโยงไปยังแต่ละบทเรียนย่อย
* **`topicX.html`:** แต่ละหน้าบรรจุเนื้อหาเชิงลึก พร้อมตัวจำลองสถานการณ์ (Interactive Widget/Simulation) หรือแผนภาพ Mermaid.js และมีปุ่มย้อนกลับ/ถัดไปที่ลื่นไหล
* **Sidebar Navigation:** เมนูข้างที่ไฮไลต์หน้าปัจจุบัน และกดเปลี่ยนไปหน้าอื่น ๆ ได้ทันที

### 2. Assessment System (`quiz.html` & `create_quiz.gs`)
* ข้อสอบปรนัย 4 ตัวเลือก อย่างน้อย 5 ข้อที่มีความสอดคล้องกับเนื้อหาในบทเรียนย่อยทุกหน้า 100%
* เฉลยและคำอธิบายเหตุผลอย่างละเอียดทั้งบนเว็บและใน Google Form
