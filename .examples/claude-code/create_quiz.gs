function createQuizForm() {
  const form = FormApp.create('แบบทดสอบ: Claude Code');
  form.setDescription('แบบทดสอบวัดผลการเรียนรู้ (Pre-Test / Post-Test) สำหรับบทเรียน Claude Code');
  form.setIsQuiz(true);
  
  const quizData = [
    {
      question: "อะไรคือความแตกต่างหลักระหว่าง Claude Code และ Claude.ai?",
      options: [
        "Claude Code ไม่ใช้โมเดล AI ของ Anthropic",
        "Claude Code เป็นเว็บแอปพลิเคชันที่มีหน้าต่างสนทนาเท่านั้น",
        "Claude Code ทำงานบน Terminal และสามารถเข้าถึงแฟ้มข้อมูล รันคำสั่ง และจัดการเวอร์ชันผ่านคำสั่งภาษาธรรมชาติ",
        "Claude Code ไม่มีระบบจัดการคำถาม-ตอบใด ๆ"
      ],
      correct: 2,
      feedback: "Claude Code เป็นเครื่องมือที่ทำงานแบบ Agentic AI ผ่าน CLI ซึ่งสามารถอ่าน โค้ด สั่งรันชุดทดสอบ และเชื่อมต่อ Git ได้ ในขณะที่ Claude.ai ทำงานแบบ Web-based Chat Interface"
    },
    {
      question: "หากต้องการติดตั้ง @anthropic-ai/claude-code สามารถใช้คำสั่งใด?",
      options: [
        "pip install claude-code",
        "npm i -g @anthropic-ai/claude-code",
        "apt-get install claude",
        "brew install claude-code"
      ],
      correct: 1,
      feedback: "Claude Code ถูกแจกจ่ายผ่าน Node Package Manager (npm) โดยรันคำสั่ง npm i -g @anthropic-ai/claude-code เพื่อติดตั้งให้เรียกใช้ได้ทั่วทั้งระบบคอมพิวเตอร์"
    },
    {
      question: "เครื่องของผู้ใช้จำเป็นต้องมีสภาพแวดล้อมการทำงานของโปรแกรมใดเพื่อรองรับการติดตั้ง Claude Code?",
      options: [
        "Python 3.0",
        "Node.js",
        "Ruby on Rails",
        "Docker"
      ],
      correct: 1,
      feedback: "ผู้ใช้จำเป็นต้องติดตั้ง Node.js Environment ไว้ล่วงหน้าก่อน เพื่อให้สามารถใช้คำสั่ง npm เพื่อดาวน์โหลดแพ็กเกจได้"
    },
    {
      question: "คำสั่งใดที่ผู้ใช้สามารถพิมพ์ในโหมดโต้ตอบ เพื่อสรุปประวัติการสนทนาและประหยัด Context Space?",
      options: [
        "/help",
        "/clear",
        "/compact",
        "/view"
      ],
      correct: 2,
      feedback: "คำสั่ง /compact จะสั่งให้บอทสรุปบทสนทนา (Conversation History) เพื่อล้างพื้นที่ Context ทำให้บอทสามารถรับรู้บริบทใหม่และช่วยประหยัด Token ได้"
    },
    {
      question: "โหมดการทำงานแบบครั้งเดียว (One-off Command Mode) ใน Claude Code ใช้งานผ่านอาร์กิวเมนต์ใด?",
      options: [
        "claude --single",
        "claude -p",
        "claude run",
        "claude --test"
      ],
      correct: 1,
      feedback: "คุณสามารถใช้งาน Print Mode โดยใส่แฟล็ก -p (เช่น claude -p 'Explain this code') ซึ่งจะไม่บันทึกสถานะการสนทนาลงในประวัติ (History)"
    },
    {
      question: "ผู้พัฒนาสามารถตรวจสอบปริมาณการใช้ Token ป้องกันค่าใช้จ่ายบานปลายด้วยคำสั่งใด?",
      options: [
        "/cost",
        "/token",
        "/context",
        "/view-cost"
      ],
      correct: 2,
      feedback: "คำสั่ง /context หรือ /view ในบางบริบท จะแสดงสถานะของการโหลดไฟล์เข้าหน่วยความจำ และสรุป Token Usage เพื่อให้ผู้พัฒนาสามารถควบคุมค่าใช้จ่ายได้อย่างมีประสิทธิภาพ"
    },
    {
      question: "ฟังก์ชันใดของ Claude Code ที่สนับสนุนเรื่องความปลอดภัยในการใช้งาน (Security Bounds)?",
      options: [
        "รันโค้ดทุกอย่างโดยไม่ต้องร้องขอ เพื่อความเร็วสูงสุด",
        "ระบบ Permission Approval เพื่อขออนุมัติผู้ใช้ก่อนกระทำการแก้ไขหรือรันคำสั่ง",
        "ส่งไฟล์ทั้งหมดในระบบปฏิบัติการขึ้นคลาวด์อัตโนมัติ",
        "ปิดการทำงานตัวเองทุกครั้งเมื่อมี Error"
      ],
      correct: 1,
      feedback: "Claude Code มีกลไก Permission Approval ซึ่งผู้ใช้สามารถตรวจสอบก่อนที่บอทจะเขียนไฟล์ทับ หรือสั่งรันคำสั่งใด ๆ"
    },
    {
      question: "เมื่อ Claude Code พบว่ามีบั๊กหลังการรันคำสั่ง /test มันจะมีกระบวนการรับมืออย่างไร?",
      options: [
        "แจ้งเตือนผู้ใช้แล้วหยุดทำงาน",
        "ลบไฟล์ที่พังทิ้งเพื่อความปลอดภัย",
        "วิเคราะห์ Error นำเสนอทางแก้ และทดลองตรวจสอบซ้ำ (Auto-healing Loop)",
        "ค้นหาข้อมูลใหม่บน Google อัตโนมัติและส่งให้ผู้ใช้อ่าน"
      ],
      correct: 2,
      feedback: "ระบบมีการใช้วงจรดีบักอัตโนมัติ คือเมื่อรันเทสต์พัง บอทจะวิเคราะห์ Error แล้วเสนอโค้ดทับใหม่ และจะวนรันเทสต์ซ้ำจนกว่าจะผ่านทั้งหมด"
    },
    {
      question: "ระบบ Single Sign-On (SSO) ใน Claude Code ถูกออกแบบมาเพื่อตอบโจทย์กลุ่มผู้ใช้งานประเภทใดเป็นหลัก?",
      options: [
        "นักศึกษา",
        "ผู้ใช้งานแบบส่วนบุคคล (Personal Use)",
        "ผู้ดูแลระบบและกลุ่มองค์กร (Enterprise / Team)",
        "นักพัฒนาโอเพนซอร์ส (Open Source)"
      ],
      correct: 2,
      feedback: "ระบบ SSO พร้อมด้วย Role-based Permissions ถูกติดตั้งมาเพื่อรองรับองค์กร Enterprise ช่วยให้การบริหารสิทธิ์ผู้ใช้เป็นไปอย่างปลอดภัยและศูนย์กลาง"
    },
    {
      question: "Claude Code สามารถสนับสนุนการทำงานกับ Git ได้หลายแง่มุม ยกเว้นข้อใด?",
      options: [
        "อ่านการเปลี่ยนแปลงไฟล์ (Git Diff)",
        "สร้างข้อความ Commit Message อัตโนมัติ",
        "จำกัดสิทธิ์การเข้าถึงให้ทำคำสั่งได้เฉพาะบน Branch ปัจจุบันเพื่อป้องกันสาขาหลัก (Protected Branch)",
        "ลบและสร้าง Repository ใหม่อัตโนมัติบน GitHub ทันทีเมื่อผู้ใช้เกิด Merge Conflict"
      ],
      correct: 3,
      feedback: "แม้ Claude Code จะผสานการทำงานกับ Git แต่ก็ไม่ได้ลบและสร้าง Repository ทิ้งอัตโนมัติเมื่อเกิดข้อผิดพลาด การจัดการ Repository จะมีกระบวนการป้องกันไม่ให้ลบโค้ดโดยพลการ"
    }
  ];

  for (let i = 0; i < quizData.length; i++) {
    const qData = quizData[i];
    const item = form.addMultipleChoiceItem();
    item.setTitle(`${i + 1}. ${qData.question}`);
    item.setPoints(1);
    item.setRequired(true);
    
    const choices = [];
    for (let j = 0; j < qData.options.length; j++) {
      choices.push(item.createChoice(qData.options[j], j === qData.correct));
    }
    item.setChoices(choices);
    
    // ตั้งค่าเฉลยคำอธิบาย (Feedback)
    const feedback = FormApp.createFeedback()
      .setText(qData.feedback)
      .build();
    item.setFeedbackForIncorrect(feedback);
    item.setFeedbackForCorrect(feedback);
  }
  
  Logger.log('Google Form created successfully! URL: ' + form.getEditUrl());
}
