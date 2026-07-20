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
  var form = FormApp.create('แบบทดสอบ: การเล่นกีต้าร์เบื้องต้น (Guitar Basics)');
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบเพื่อวัดความรู้ความเข้าใจเกี่ยวกับการเล่นกีต้าร์เบื้องต้น ส่วนประกอบของกีต้าร์ การตั้งสาย และการจับคอร์ดเบื้องต้น');

  // คำถามข้อที่ 1
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('ในการระบุชื่อสายของกีต้าร์ 6 สายมาตรฐาน ข้อใดอธิบายเกี่ยวกับการนับสายได้ถูกต้อง?')
       .setChoices([
         item1.createChoice('สายที่ 1 คือสายที่อยู่บนสุด มีขนาดใหญ่ที่สุด และมีเสียงต่ำที่สุด', false),
         item1.createChoice('สายที่ 1 คือสายที่อยู่ล่างสุด มีขนาดเล็กที่สุด และมีเสียงสูงที่สุด', true),
         item1.createChoice('สายที่ 6 คือสายที่อยู่ล่างสุด มีขนาดเล็กที่สุด และมีเสียงสูงที่สุด', false),
         item1.createChoice('สายทุกสายมีขนาดเท่ากัน และนับจากบนลงล่างเป็นสายที่ 1 ถึง 6', false)
       ])
       .setPoints(1);
  var feedback1 = FormApp.createFeedback()
                         .setText('สายกีต้าร์จะนับสายล่างสุด (ซึ่งเป็นสายที่บางที่สุดและให้เสียงสูงที่สุด) เป็นสายที่ 1 และนับไล่ขึ้นมาด้านบนจนถึงสายบนสุดที่มีขนาดหนาที่สุดเป็นสายที่ 6')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // คำถามข้อที่ 2
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('การตั้งสายมาตรฐาน (Standard Tuning) ของกีต้าร์ ไล่เรียงจากสายที่ 6 (สายบนสุด) ลงมาจนถึงสายที่ 1 (สายล่างสุด) คือข้อใด?')
       .setChoices([
         item2.createChoice('E - A - D - G - B - E', true),
         item2.createChoice('E - B - G - D - A - E', false),
         item2.createChoice('C - G - D - A - E - B', false),
         item2.createChoice('D - G - C - F - A - D', false)
       ])
       .setPoints(1);
  var feedback2 = FormApp.createFeedback()
                         .setText('การจูนสายมาตรฐานของกีต้าร์ (Standard Tuning) ไล่ระดับเสียงจากสายใหญ่ไปหาสายเล็ก (สาย 6 ไป 1) คือ E - A - D - G - B - E โดยมีสาย 6 เป็นเสียง E ต่ำ และสาย 1 เป็นเสียง E สูง')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // คำถามข้อที่ 3
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('เมื่ออ่านแผนภาพตารางคอร์ด (Chord Diagram) ตัวเลข 1, 2, 3, 4 ที่ระบุในจุดกดนิ้ว แทนนิ้วมือของมือซ้ายตามข้อใด?')
       .setChoices([
         item3.createChoice('1 = นิ้วโป้ง, 2 = นิ้วชี้, 3 = นิ้วกลาง, 4 = นิ้วนาง', false),
         item3.createChoice('1 = นิ้วชี้, 2 = นิ้วกลาง, 3 = นิ้วนาง, 4 = นิ้วโป้ง', false),
         item3.createChoice('1 = นิ้วชี้, 2 = นิ้วกลาง, 3 = นิ้วนาง, 4 = นิ้วก้อย', true),
         item3.createChoice('1 = นิ้วโป้ง, 2 = นิ้วชี้, 3 = นิ้วนาง, 4 = นิ้วก้อย', false)
       ])
       .setPoints(1);
  var feedback3 = FormApp.createFeedback()
                         .setText('ในตารางคอร์ด ตัวเลขบนจุดกดจะแทนตำแหน่งนิ้วมือซ้าย ได้แก่ เลข 1 คือนิ้วชี้, เลข 2 คือนิ้วกลาง, เลข 3 คือนิ้วนาง และเลข 4 คือนิ้วก้อย')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // คำถามข้อที่ 4
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('กฎเหล็กข้อใดสำคัญที่สุดในการวางนิ้วจับคอร์ดเพื่อป้องกันเสียงคอร์ดที่ออกมา \'เสียงบอด\'?')
       .setChoices([
         item4.createChoice('กดสายให้ห่างจากเฟรตเหล็ก (Fret Wire) ไปทางซ้ายให้มากที่สุด', false),
         item4.createChoice('ใช้นิ้ววางราบแบนขนานกับฟิงเกอร์บอร์ดเพื่อให้ปิดสายง่ายขึ้น', false),
         item4.createChoice('ใช้นิ้วตั้งฉาก 90 องศากับฟิงเกอร์บอร์ด และกดนิ้วให้ใกล้แถบเฟรตเหล็กด้านขวาแต่อย่าทับแถบ', true),
         item4.createChoice('ใช้เล็บมือซ้ายที่ยาวช่วยจิกกดลงไปบนสายกีต้าร์เพื่อให้ลึกขึ้น', false)
       ])
       .setPoints(1);
  var feedback4 = FormApp.createFeedback()
                         .setText('การวางนิ้วตั้งฉาก 90 องศาช่วยป้องกันเนื้อนิ้วไปเบียดสายข้างๆ และการกดนิ้วให้ชิดเฟรตเหล็กด้านขวาจะช่วยให้ระดับเสียงแน่นใสเคลียร์ที่สุดโดยไม่ต้องออกแรงกดมากเกินไป')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // คำถามข้อที่ 5
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('การจับคอร์ด C Major (คอร์ด C) ที่ถูกต้องตามบทเรียน จะต้องใช้นิ้วมือซ้ายกดที่ตำแหน่งใดบ้าง?')
       .setChoices([
         item5.createChoice('สาย 3 เฟรต 2 (นิ้วชี้), สาย 1 เฟรต 2 (นิ้วกลาง), สาย 2 เฟรต 3 (นิ้วนาง)', false),
         item5.createChoice('สาย 5 เฟรต 3 (นิ้วนาง), สาย 4 เฟรต 2 (นิ้วกลาง), สาย 2 เฟรต 1 (นิ้วชี้)', true),
         item5.createChoice('สาย 6 เฟรต 3 (นิ้วกลาง), สาย 5 เฟรต 2 (นิ้วชี้), สาย 1 เฟรต 3 (นิ้วนาง)', false),
         item5.createChoice('สาย 5 เฟรต 2 (นิ้วชี้), สาย 4 เฟรต 2 (นิ้วกลาง)', false)
       ])
       .setPoints(1);
  var feedback5 = FormApp.createFeedback()
                         .setText('คอร์ด C Major จับโดยใช้นิ้วนางกดสาย 5 เฟรต 3, นิ้วกลางกดสาย 4 เฟรต 2, และนิ้วชี้กดสาย 2 เฟรต 1 ส่วนสาย 6 จะเป็นสายเงียบที่ไม่ดีดเสียง (X)')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  Logger.log('สร้างแบบทดสอบเรียบร้อยแล้ว!');
  Logger.log('ลิงก์สำหรับเข้าแก้ไขแบบฟอร์ม (สำหรับครู): ' + form.getEditUrl());
  Logger.log('ลิงก์สำหรับนำไปใช้ตอบจริง (สำหรับนักเรียน): ' + form.getPublishedUrl());
}
