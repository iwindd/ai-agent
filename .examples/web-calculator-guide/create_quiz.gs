function createWebCalculatorQuiz() {
  const form = FormApp.create('แบบทดสอบ: สร้างเครื่องคิดเลขด้วย HTML, CSS, JavaScript');
  form.setDescription('แบบทดสอบจำนวน 10 ข้อ เพื่อวัดความเข้าใจในการพัฒนา Web Calculator');
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setShuffleQuestions(true);
  
  const questionsData = [
    {
      title: "แท็ก HTML ใดที่เหมาะสมที่สุดสำหรับสร้างปุ่มบนเครื่องคิดเลข?",
      options: ["<div>", "<span>", "<input type='button'>", "<button>"],
      correct: "<button>",
      feedback: "แท็ก <button> เหมาะสมที่สุดสำหรับการสร้างปุ่มที่ผู้ใช้สามารถคลิกได้ เพราะออกแบบมาเพื่อการโต้ตอบโดยเฉพาะ"
    },
    {
      title: "คำสั่ง CSS ใดเหมาะที่สุดสำหรับการจัดปุ่มเครื่องคิดเลขเป็นรูปแบบตาราง?",
      options: ["display: inline-block;", "display: flex;", "display: grid;", "display: table;"],
      correct: "display: grid;",
      feedback: "CSS Grid (display: grid;) ออกแบบมาโดยเฉพาะสำหรับการจัดวางเนื้อหาในรูปแบบตาราง 2 มิติ (แถวและคอลัมน์) ทำให้เหมาะมากสำหรับทำแผงปุ่มเครื่องคิดเลข"
    },
    {
      title: "เหตุใดจึงไม่แนะนำให้ใช้ฟังก์ชัน eval() ในการคำนวณผลลัพธ์ของเครื่องคิดเลขเว็บ?",
      options: ["เพราะทำงานช้าเกินไป", "เพราะเป็นช่องโหว่ด้านความปลอดภัยที่อาจทำให้เกิดการโจมตี (Code injection)", "เพราะไม่รองรับการคำนวณจุดทศนิยม", "เพราะรองรับเฉพาะเบราว์เซอร์เก่าๆ เท่านั้น"],
      correct: "เพราะเป็นช่องโหว่ด้านความปลอดภัยที่อาจทำให้เกิดการโจมตี (Code injection)",
      feedback: "ฟังก์ชัน eval() เป็นช่องโหว่ความปลอดภัยร้ายแรง เพราะมันจะรันคำสั่ง JavaScript ใดๆ ก็ตามที่ส่งให้มัน ทำให้ผู้ไม่หวังดีอาจใช้เพื่อเจาะระบบได้"
    },
    {
      title: "ใน JavaScript การดักจับเหตุการณ์การกดปุ่มจากผู้ใช้ ควรใช้เมธอด (Method) ใด?",
      options: ["document.querySelector()", "console.log()", "addEventListener()", "setTimeout()"],
      correct: "addEventListener()",
      feedback: "addEventListener('click', ...) ถูกใช้เพื่อรับฟัง (listen) เหตุการณ์ว่ามีผู้ใช้คลิกปุ่มหรือไม่"
    },
    {
      title: "DOM (Document Object Model) มีความหมายตรงกับข้อใดมากที่สุด?",
      options: ["ภาษาคอมพิวเตอร์ชนิดหนึ่ง", "โครงสร้างของหน้าเว็บที่ JavaScript สามารถแก้ไขได้แบบเรียลไทม์", "รูปแบบตารางใน CSS", "ฐานข้อมูลสำหรับเก็บข้อมูลหน้าเว็บ"],
      correct: "โครงสร้างของหน้าเว็บที่ JavaScript สามารถแก้ไขได้แบบเรียลไทม์",
      feedback: "DOM เป็นแบบจำลองโครงสร้างต้นไม้ของหน้าเว็บที่ทำให้ภาษาอย่าง JavaScript เข้าไปแก้ไขโครงสร้าง HTML หรือคุณสมบัติอื่นๆ ได้"
    },
    {
      title: "Pseudo-class :hover ใน CSS มีประโยชน์อย่างไรสำหรับปุ่มเครื่องคิดเลข?",
      options: ["ทำปุ่มให้เป็นวงกลม", "เปลี่ยนสีหรือคุณสมบัติปุ่มเมื่อเอาเมาส์ชี้ เพื่อให้เกิดสถานะการโต้ตอบ (Interactive State)", "ป้องกันไม่ให้ผู้ใช้กดปุ่มซ้ำ", "เปลี่ยนขนาดหน้าจอตามอุปกรณ์ (Responsive)"],
      correct: "เปลี่ยนสีหรือคุณสมบัติปุ่มเมื่อเอาเมาส์ชี้ เพื่อให้เกิดสถานะการโต้ตอบ (Interactive State)",
      feedback: ":hover ใช้เปลี่ยนสไตล์ขององค์ประกอบเมื่อผู้ใช้นำเมาส์ไปชี้ ทำให้ผู้ใช้รู้ว่าปุ่มนี้สามารถคลิกได้"
    },
    {
      title: "Edge Case (กรณีขอบข่าย) ใดต่อไปนี้ที่ต้องระวังในการพัฒนาเครื่องคิดเลข?",
      options: ["การบวกเลขจำนวนมาก", "การคูณเลขทศนิยม", "การหารด้วยศูนย์ (Division by Zero)", "การกดปุ่มเครื่องหมายเท่ากับ"],
      correct: "การหารด้วยศูนย์ (Division by Zero)",
      feedback: "การหารด้วยศูนย์ใน JavaScript จะให้ค่า Infinity ซึ่งหากไม่เขียนโปรแกรมดักไว้ (เช่น if(divisor === 0)) อาจทำให้การคำนวณต่อๆ ไปผิดพลาดหรือพังได้"
    },
    {
      title: "ถ้าต้องการให้หน้าจอเครื่องคิดเลขไม่สามารถพิมพ์ตัวอักษรใส่เข้าไปได้โดยตรง ควรใช้แท็กใด?",
      options: ["<input type='text'>", "<input type='number'>", "<input type='text' readonly>", "<textarea>"],
      correct: "<input type='text' readonly>",
      feedback: "แอตทริบิวต์ readonly ป้องกันไม่ให้ผู้ใช้พิมพ์ข้อความลงในช่อง input ได้ แต่ยังสามารถแก้ไขค่าผ่าน JavaScript ได้"
    },
    {
      title: "การใช้คำสั่ง Switch/Case ในการประเมินเครื่องหมายดำเนินการ (Operators) มีข้อดีอย่างไร?",
      options: ["ทำให้หน้าเว็บโหลดเร็วขึ้น 10 เท่า", "ใช้จัดตำแหน่งปุ่มให้สวยงามขึ้น", "ช่วยให้โค้ดเป็นระเบียบและประมวลผลการคำนวณได้อย่างปลอดภัยกว่าการใช้ eval()", "ทำให้ปุ่มสามารถเปลี่ยนสีได้ตามเครื่องหมาย"],
      correct: "ช่วยให้โค้ดเป็นระเบียบและประมวลผลการคำนวณได้อย่างปลอดภัยกว่าการใช้ eval()",
      feedback: "Switch/Case ช่วยจับคู่เครื่องหมายเพื่อแยกแยะว่าต้องนำตัวเลขมาบวก ลบ คูณ หรือหารอย่างชัดเจน ทำให้ปลอดภัยและโค้ดอ่านง่ายกว่าการประเมินสตริงทั้งก้อน"
    },
    {
      title: "ถ้าต้องการให้เครื่องคิดเลขอยู่กึ่งกลางหน้าจอเสมอ คำสั่ง Flexbox ใดบนแท็ก <body> ที่ถูกต้อง?",
      options: ["display: flex; center: all;", "display: flex; justify-content: center; align-items: center;", "display: flex; text-align: center; margin: auto;", "display: flex; position: center;"],
      correct: "display: flex; justify-content: center; align-items: center;",
      feedback: "justify-content: center; จัดกึ่งกลางแนวนอน และ align-items: center; จัดกึ่งกลางแนวตั้ง ในโหมด display: flex;"
    }
  ];

  questionsData.forEach(q => {
    let item = form.addMultipleChoiceItem();
    item.setTitle(q.title)
        .setPoints(1)
        .setChoices(q.options.map(opt => item.createChoice(opt, opt === q.correct)));
        
    let feedback = FormApp.createFeedback().setText(q.feedback).build();
    item.setFeedbackForCorrect(feedback);
    item.setFeedbackForIncorrect(feedback);
  });

  Logger.log('Published URL: ' + form.getPublishedUrl());
  Logger.log('Editor URL: ' + form.getEditUrl());
}
