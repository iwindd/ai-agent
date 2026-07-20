/**
 * =========================================================================
 * Google Apps Script: เครื่องมือสร้างแบบทดสอบวิชาการสังเคราะห์ด้วยแสงอัตโนมัติ
 * =========================================================================
 * 
 * วิธีการนำไปใช้งานบนบัญชี Google ของคุณ:
 * 1. เปิดเว็บไซต์ https://script.google.com/ (Google Apps Script)
 * 2. ล็อกอินด้วยบัญชี Google (Gmail) เดียวกับที่คุณใช้เข้า Google Drive
 * 3. คลิกปุ่ม "โครงการใหม่" (New Project) สีน้ำเงินที่มุมซ้ายบน
 * 4. ลบโค้ดเริ่มต้นในไฟล์ `รหัส.gs` (Code.gs) ออกให้หมด
 * 5. คัดลอกโค้ดทั้งหมดในไฟล์นี้ไปวางในพื้นที่แก้ไขรหัส
 * 6. กดปุ่มบันทึก (รูปแผ่นดิสก์) หรือกด Ctrl+S
 * 7. เลือกฟังก์ชัน `createPhotosynthesisQuiz` แล้วกดปุ่ม "เรียกใช้" (Run) ด้านบน
 * 8. ในการรันครั้งแรก Google จะขอ "ตรวจสอบสิทธิ์" ให้คลิกตรวจสอบสิทธิ์และอนุญาตสิทธิ์การเข้าถึง 
 *    (หากเจอกล่องเตือนความปลอดภัยสีแดง ให้เลือก "ขั้นสูง/Advanced" -> "ไปที่โครงการที่ไม่มีชื่อ/Go to project (unsafe)")
 * 9. ดูผลลัพธ์ในหน้าต่าง "บันทึกการทำงาน" (Execution log) ด้านล่าง ซึ่งจะแสดงลิงก์สำหรับนำไปใช้แชร์และแก้ไข
 */

function createPhotosynthesisQuiz() {
  // สร้าง Google Form ใหม่
  var form = FormApp.create('แบบทดสอบ: กระบวนการสังเคราะห์ด้วยแสง (Photosynthesis)');
  
  // ตั้งค่าให้เป็นแบบทดสอบ (Quiz) และแสดงแถบความคืบหน้า
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบวัดผลการเรียนรู้วิชาวิทยาศาสตร์ชีวภาพ เรื่อง กระบวนการสังเคราะห์ด้วยแสงของพืช');
  
  // ข้อที่ 1
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('1. สารสีคลอโรฟิลล์ (Chlorophyll) บรรจุอยู่หนาแน่นที่สุดและทำหน้าที่รับแสงอยู่บริเวณใดของคลอโรพลาสต์?')
       .setChoices([
         item1.createChoice('สโตรมา (Stroma)', false),
         item1.createChoice('เยื่อหุ้มชั้นนอก (Outer membrane)', false),
         item1.createChoice('เยื่อหุ้มไทลาคอยด์ (Thylakoid membrane)', true),
         item1.createChoice('ช่องว่างระหว่างเยื่อหุ้ม (Intermembrane space)', false)
       ])
       .setRequired(true)
       .setPoints(1);
       
  var feedback1 = FormApp.createFeedback()
                         .setText('คำตอบที่ถูกต้องคือ: เยื่อหุ้มไทลาคอยด์ (Thylakoid membrane)\nคำอธิบาย: คลอโรฟิลล์เป็นสารสีที่ไม่ละลายในน้ำ ซึ่งฝังตัวอยู่บนเยื่อหุ้มไทลาคอยด์เพื่อทำหน้าที่ดูดกลืนพลังงานแสง ส่วนสโตรมา (Stroma) เป็นของเหลวที่เกิดปฏิกิริยาตรึงคาร์บอนไดออกไซด์')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // ข้อที่ 2
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('2. ในปฏิกิริยาเคมีรวมของการสังเคราะห์ด้วยแสงของพืชสีเขียว สารใดบ้างที่เป็นสารตั้งต้นหลัก (Reactants)?')
       .setChoices([
         item2.createChoice('คาร์บอนไดออกไซด์และน้ำ', true),
         item2.createChoice('แก๊สออกซิเจนและน้ำตาลกลูโคส', false),
         item2.createChoice('แก๊สคาร์บอนไดออกไซด์และแก๊สออกซิเจน', false),
         item2.createChoice('น้ำตาลกลูโคสและน้ำ', false)
       ])
       .setRequired(true)
       .setPoints(1);
       
  var feedback2 = FormApp.createFeedback()
                         .setText('คำตอบที่ถูกต้องคือ: คาร์บอนไดออกไซด์และน้ำ\nคำอธิบาย: สมการเคมีโดยสรุปของการสังเคราะห์ด้วยแสงจะใช้ คาร์บอนไดออกไซด์ (CO₂) และ น้ำ (H₂O) เป็นสารตั้งต้นในการทำปฏิกิริยา โดยมีแสงและคลอโรฟิลล์ช่วยกระตุ้น')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // ข้อที่ 3
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('3. ในปฏิกิริยาแสง (Light Reaction) แก๊สออกซิเจน (O₂) ที่ถูกปล่อยออกมามีที่มาจากกระบวนการสลายตัวของสารใด?')
       .setChoices([
         item3.createChoice('การสลายตัวของคาร์บอนไดออกไซด์ด้วยเอนไซม์', false),
         item3.createChoice('การสลายโมเลกุลน้ำด้วยแสง (Photolysis)', true),
         item3.createChoice('การทำปฏิกิริยาระหว่างน้ำตาลกลูโคสกับน้ำ', false),
         item3.createChoice('กระบวนการส่งต่ออิเล็กตรอนของระบบแสง I', false)
       ])
       .setRequired(true)
       .setPoints(1);
       
  var feedback3 = FormApp.createFeedback()
                         .setText('คำตอบที่ถูกต้องคือ: การสลายโมเลกุลน้ำด้วยแสง (Photolysis)\nคำอธิบาย: น้ำ (H₂O) จะถูกสลายตัวในปฏิกิริยาแสงที่ระบบแสง II (Photosystem II) เพื่อป้อนอิเล็กตรอนคืนให้กับระบบ ส่งผลให้เกิดโปรตอน (H⁺) และก๊าซออกซิเจน (O₂) ปล่อยออกมา')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // ข้อที่ 4
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('4. การตรึงคาร์บอนไดออกไซด์ในขั้นตอนแรกสุดของวัฏจักรคัลวิน (Calvin Cycle) ต้องอาศัยเอนไซม์ชนิดใดเป็นตัวเร่งปฏิกิริยา?')
       .setChoices([
         item4.createChoice('ATP Synthase', false),
         item4.createChoice('Rubisco', true),
         item4.createChoice('Amylase', false),
         item4.createChoice('Dehydrogenase', false)
       ])
       .setRequired(true)
       .setPoints(1);
       
  var feedback4 = FormApp.createFeedback()
                         .setText('คำตอบที่ถูกต้องคือ: Rubisco\nคำอธิบาย: เอนไซม์ Rubisco (Ribulose-1,5-bisphosphate carboxylase/oxygenase) ทำหน้าที่เร่งปฏิกิริยาการตรึงคาร์บอนไดออกไซด์กับ RuBP (สารที่มีคาร์บอน 5 อะตอม) เพื่อเปลี่ยนรูปเป็น PGA (สารที่มีคาร์บอน 3 อะตอม)')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // ข้อที่ 5
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('5. สารพลังงานเคมีสูงชนิดใดที่เป็นผลผลิตจากปฏิกิริยาแสงและถูกนำส่งไปใช้ทำปฏิกิริยาต่อในวัฏจักรคัลวิน?')
       .setChoices([
         item5.createChoice('ADP และ NADP⁺', false),
         item5.createChoice('กลูโคสและแก๊สออกซิเจน', false),
         item5.createChoice('ATP และ NADPH', true),
         item5.createChoice('PGA และ RuBP', false)
       ])
       .setRequired(true)
       .setPoints(1);
       
  var feedback5 = FormApp.createFeedback()
                         .setText('คำตอบที่ถูกต้องคือ: ATP และ NADPH\nคำอธิบาย: ปฏิกิริยาแสงเก็บสะสมพลังงานจากแสงอาทิตย์มาไว้ในโครงสร้างทางเคมีคือ ATP และ NADPH (สารลดแรงตึงตัวพลังงานสูง) เพื่อใช้ส่งต่อเป็นแรงขับเคลื่อนและตัวให้อิเล็กตรอนในวัฏจักรคัลวินเพื่อตรึงคาร์บอนไดออกไซด์ออกมาเป็นน้ำตาล')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  // พิมพ์ข้อมูล URL ลงในบันทึกของสคริปต์
  Logger.log('========================================================================');
  Logger.log('สร้างแบบทดสอบ Google Form สำเร็จแล้ว!');
  Logger.log('========================================================================');
  Logger.log('🔗 ลิงก์สำหรับคุณครูเพื่อเข้าแก้ไข (Edit Link): ' + form.getEditUrl());
  Logger.log('🔗 ลิงก์สำหรับส่งให้นักเรียนทำข้อสอบ (Published Link): ' + form.getPublishedUrl());
  Logger.log('========================================================================');
}
