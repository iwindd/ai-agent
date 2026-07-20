/**
 * วิธีการใช้งาน:
 * 1. คัดลอกโค้ดทั้งหมดนี้ไปวางใน Google Apps Script (https://script.google.com)
 * 2. กดสร้าง โครงการใหม่ (New Project)
 * 3. ลบโค้ดเริ่มต้นออก วางสคริปต์นี้ลงไปแทน
 * 4. กดปุ่ม เรียกใช้ (Run) ด้านบน
 * 5. ระบบจะขออนุญาตสิทธิ์เข้าถึง Google Drive และ Google Forms ให้กดยอมรับสิทธิ์
 * 6. คัดลอกลิงก์ฟอร์มที่ได้ในแถบบันทึกการทำงาน (Log) เพื่อนำไปใช้งานหรือแชร์ต่อ
 */

function createFormQuiz() {
  var form = FormApp.create('แบบทดสอบ: ทางเดินคอร์ดและจังหวะเคาะ (Chord Progression & Rhythm)');
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบเพื่อวัดความรู้ความเข้าใจเกี่ยวกับทฤษฎีทางเดินคอร์ด (Chord Progression) การจับคู่จังหวะดีด และการสลับสับเปลี่ยนห้องเพลงในอัตราจังหวะต่างๆ');

  // คำถามข้อที่ 1
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('คำว่า "ทางเดินคอร์ด (Chord Progression)" หมายถึงข้อใดในทฤษฎีดนตรีสากล?')
       .setChoices([
         item1.createChoice('การเรียงลำดับชุดของคอร์ดตั้งแต่ 2 คอร์ดขึ้นไปดีดเล่นต่อเนื่องเพื่อสร้างอารมณ์ประสานเสียง', true),
         item1.createChoice('การนับขยับสายกีต้าร์ 1-6 สลับไปมาด้วยข้อมือขวา', false),
         item1.createChoice('การตั้งความเร็วของจังหวะเคาะชีพจรเพลงให้คงที่ที่สุด', false),
         item1.createChoice('การเล่นเฉพาะโน้ตคอร์ดทีละสาย', false)
       ])
       .setPoints(1);
  var feedback1 = FormApp.createFeedback()
                         .setText('ทางเดินคอร์ด (Chord Progression) คือทฤษฎีการเรียงลำดับชุดคอร์ดต่างๆ ให้ดำเนินเชื่อมต่อไปข้างหน้า เพื่อสร้างเฉดสีอารมณ์และความรู้สึกทิศทางของเสียงเพลงสอดประสานกัน')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // คำถามข้อที่ 2
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('ในสเกลคีย์ C Major สัญลักษณ์เลขโรมันตัวใหญ่ตัวที่สี่ "IV" และตัวที่ห้า "V" แทนคอร์ดใดตามลำดับ?')
       .setChoices([
         item2.createChoice('คอร์ด F และ G', true),
         item2.createChoice('คอร์ด Dm และ Em', false),
         item2.createChoice('คอร์ด G และ Am', false),
         item2.createChoice('คอร์ด C และ F', false)
       ])
       .setPoints(1);
  var feedback2 = FormApp.createFeedback()
                         .setText('ในขั้นบันไดเสียง C Major: C=I, Dm=ii, Em=iii, F=IV, G=V, Am=vi ดังนั้น คอร์ดลำดับสี่ IV คือคอร์ด F Major และคอร์ดลำดับห้า V คือคอร์ด G Major')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // คำถามข้อที่ 3
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('ทางเดินคอร์ดยอดนิยมในเพลงป๊อปคลาสสิกสูตรสี่คอร์ดมหัศจรรย์ (I - V - vi - IV) คือข้อใดในคีย์ C Major?')
       .setChoices([
         item3.createChoice('C - F - G - Am', false),
         item3.createChoice('C - G - Am - F', true),
         item3.createChoice('Am - F - C - G', false),
         item3.createChoice('Dm - G - C - C', false)
       ])
       .setPoints(1);
  var feedback3 = FormApp.createFeedback()
                         .setText('คอร์ดอันดับ I = C, V = G, vi = Am, IV = F ดังนั้น เมื่อเรียงลำดับตามโครงสร้าง I - V - vi - IV จะได้ทางเดินคอร์ดป๊อปที่ได้รับความนิยมคือ C - G - Am - F')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // คำถามข้อที่ 4
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('เมื่อดีดกีต้าร์เชื่อมต่อระหว่างคอร์ด จังหวะที่เป็นมาตรฐานและสมูทที่สุดในการขยับมือซ้ายเปลี่ยนคอร์ดคือข้อใด?')
       .setChoices([
         item4.createChoice('เปลี่ยนคอร์ดทันทีตรงจังหวะเคาะแรก (Beat 1) ของห้องใหม่', true),
         item4.createChoice('หยุดเว้นวรรคดีดเงียบ 2 วินาทีเพื่อให้มือซ้ายย้ายเสร็จก่อนค่อยดีดต่อ', false),
         item4.createChoice('เปลี่ยนคอร์ดสุ่มเมื่อใดก็ได้ระหว่างกลางห้องเพลงเพื่อความขัดจังหวะ', false),
         item4.createChoice('เปลี่ยนคอร์ดเฉพาะจังหวะที่ข้อมือสับดีดขึ้น (Up) เท่านั้น', false)
       ])
       .setPoints(1);
  var feedback4 = FormApp.createFeedback()
                         .setText('ตามสากล การประสานเสียงจะเริ่มนับจังหวะตกที่ Beat 1 ของแต่ละห้องเพลง การเปลี่ยนคอร์ดมือซ้ายตรงจังหวะแรกของห้องถัดไปพอดีจะช่วยให้ทิศทางประสานคอร์ดลื่นไหลและกลมกลืนที่สุด')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // คำถามข้อที่ 5
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('หากนักเรียนเปลี่ยนสลับอัตราจังหวะจาก 4/4 Pop Strum ไปเป็น 3/4 Waltz ในเครื่อง Sequencer จะส่งผลอย่างไรต่อการเคาะห้องเพลง?')
       .setChoices([
         item5.createChoice('จะเพิ่มจำนวนจังหวะเคาะเป็น 5 จังหวะต่อหนึ่งห้อง', false),
         item5.createChoice('จะลดจำนวนจังหวะเคาะลงเหลือ 3 จังหวะต่อห้องเพลง', true),
         item5.createChoice('จำนวนจังหวะเคาะจะยาวขึ้นเป็น 8 จังหวะโดยไม่มีเสียงเงียบ', false),
         item5.createChoice('ระดับระดับเสียงบี๊บจูนเนอร์จะแหลมขึ้นหนึ่งระดับ', false)
       ])
       .setPoints(1);
  var feedback5 = FormApp.createFeedback()
                         .setText('อัตราจังหวะ 3/4 (เช่น จังหวะเต้นรำวอลซ์) มีเลขบนเป็นเลข 3 ซึ่งกำหนดให้ในหนึ่งห้องเพลงมีจังหวะเคาะชีพจรเพลงเพียง 3 จังหวะ แตกต่างจาก 4/4 ที่มี 4 จังหวะต่อห้อง')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  Logger.log('สร้างแบบทดสอบเรียบร้อยแล้ว!');
  Logger.log('ลิงก์สำหรับเข้าแก้ไขแบบฟอร์ม (สำหรับครู): ' + form.getEditUrl());
  Logger.log('ลิงก์สำหรับนำไปใช้ตอบจริง (สำหรับนักเรียน): ' + form.getPublishedUrl());
}
