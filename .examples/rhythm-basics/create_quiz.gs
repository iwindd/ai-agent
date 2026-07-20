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
  var form = FormApp.create('แบบทดสอบ: จังหวะดนตรีพื้นฐาน (Rhythm Basics)');
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบเพื่อวัดความรู้ความเข้าใจเกี่ยวกับจังหวะดนตรีสากล อัตราจังหวะ ค่าตัวโน้ต และการใช้เครื่องเคาะจังหวะเมโทรนอม');

  // คำถามข้อที่ 1
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('หน่วยวัด "BPM" ย่อมาจากคำว่าอะไร และหมายถึงข้อใดในทางดนตรี?')
       .setChoices([
         item1.createChoice('Beats Per Measure - จำนวนจังหวะทั้งหมดในเพลงหนึ่งเพลง', false),
         item1.createChoice('Beats Per Minute - จำนวนจังหวะเคาะชีพจรดนตรีต่อ 1 นาทีเพื่อวัดความเร็ว', true),
         item1.createChoice('Barlines Per Melody - จำนวนห้องเพลงที่สอดคล้องกับทำนองเพลง', false),
         item1.createChoice('Base Pitch Modulator - การปรับแต่งความหนาของระดับเสียงเบส', false)
       ])
       .setPoints(1);
  var feedback1 = FormApp.createFeedback()
                         .setText('BPM ย่อมาจาก Beats Per Minute แปลตรงตัวคือ "จำนวนครั้งที่จังหวะเคาะต่อ 1 นาที" ใช้ระบุความช้าหรือเร็ว (Tempo) ของระดับชีพจรเพลงอย่างเป็นมาตรฐาน')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // คำถามข้อที่ 2
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('โน้ตชนิดใดมีความยาวเทียบเท่ากับโน้ตตัวขาว (Half Note) สองตัวรวมกันพอดี?')
       .setChoices([
         item2.createChoice('โน้ตตัวเขบ็ต 1 ชั้น (Eighth Note)', false),
         item2.createChoice('โน้ตตัวกลม (Whole Note)', true),
         item2.createChoice('โน้ตตัวดำ (Quarter Note)', false),
         item2.createChoice('โน้ตตัวขาวจุด (Dotted Half Note)', false)
       ])
       .setPoints(1);
  var feedback2 = FormApp.createFeedback()
                         .setText('ตามสัดส่วนคณิตศาสตร์ของตัวโน้ต: โน้ตตัวกลมมีค่า 4 จังหวะ และโน้ตตัวขาวมีค่า 2 จังหวะ ดังนั้น โน้ตตัวขาว 2 ตัวรวมกัน (2 + 2 = 4) จึงมีความยาวเสียงเท่ากับโน้ตตัวกลม 1 ตัวพอดี')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // คำถามข้อที่ 3
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('ในสัญลักษณ์สัดส่วนอัตราจังหวะ 4/4 ตัวเลข "4" ตัวบน หมายถึงข้อใด?')
       .setChoices([
         item3.createChoice('โน้ตตัวดำมีค่าเท่ากับ 1 จังหวะเคาะ', false),
         item3.createChoice('เพลงนี้มีความยาวทั้งหมดไม่เกิน 4 นาที', false),
         item3.createChoice('มีจังหวะเคาะทั้งหมด 4 จังหวะในหนึ่งห้องเพลง', true),
         item3.createChoice('เสียงเคาะจะเน้นจังหวะที่ 4 ของห้องเสมอ', false)
       ])
       .setPoints(1);
  var feedback3 = FormApp.createFeedback()
                         .setText('ในเลขสัดส่วนจังหวะ ตัวเลขด้านบนจะระบุ "จำนวนจังหวะเคาะต่อ 1 ห้องเพลง" เสมอ ส่วนตัวเลขตัวล่างจะระบุประเภทโน้ตที่นับเป็น 1 จังหวะ (ซึ่งเลข 4 หมายถึงโน้ตตัวดำ)')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // คำถามข้อที่ 4
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('เครื่องมือหรือเครื่องส่งสัญญาณชนิดใดที่มีไว้เพื่อช่วยเหลือให้นักดนตรีสามารถควบคุมจังหวะ (Tempo) ให้คงที่และเที่ยงตรงขณะฝึกซ้อม?')
       .setChoices([
         item4.createChoice('จูนเนอร์ (Tuner)', false),
         item4.createChoice('เมโทรนอม (Metronome)', true),
         item4.createChoice('ปิ๊กอัพ (Pickup)', false),
         item4.createChoice('คาโป้ (Capo)', false)
       ])
       .setPoints(1);
  var feedback4 = FormApp.createFeedback()
                         .setText('เมโทรนอม (Metronome) คือเครื่องเคาะให้จังหวะที่จะเคาะสม่ำเสมอตลอดเวลาตามค่าความเร็ว BPM ที่ตั้งไว้ ช่วยรักษาระดับจังหวะของผู้นั่งเล่นดนตรีไม่ให้ยืดช้าลงหรือเร่งเร็วขึ้น')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // คำถามข้อที่ 5
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('ข้อใดเรียงลำดับประเภทของตัวโน้ตตามค่าความยาวของจังหวะจาก "มากที่สุด" ไปหา "น้อยที่สุด" ได้ถูกต้อง?')
       .setChoices([
         item5.createChoice('ตัวดำ -> ตัวขาว -> ตัวกลม -> ตัวเขบ็ต 1 ชั้น', false),
         item5.createChoice('ตัวกลม -> ตัวขาว -> ตัวดำ -> ตัวเขบ็ต 1 ชั้น', true),
         item5.createChoice('ตัวเขบ็ต 1 ชั้น -> ตัวดำ -> ตัวขาว -> ตัวกลม', false),
         item5.createChoice('ตัวขาว -> ตัวกลม -> ตัวดำ -> ตัวเขบ็ต 1 ชั้น', false)
       ])
       .setPoints(1);
  var feedback5 = FormApp.createFeedback()
                         .setText('การเรียงลำดับจากยาวสุดไปสั้นสุดคือ: โน้ตตัวกลม (4 จังหวะ) -> โน้ตตัวขาว (2 จังหวะ) -> โน้ตตัวดำ (1 จังหวะ) -> โน้ตตัวเขบ็ต 1 ชั้น (0.5 จังหวะ)')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  Logger.log('สร้างแบบทดสอบเรียบร้อยแล้ว!');
  Logger.log('ลิงก์สำหรับเข้าแก้ไขแบบฟอร์ม (สำหรับครู): ' + form.getEditUrl());
  Logger.log('ลิงก์สำหรับนำไปใช้ตอบจริง (สำหรับนักเรียน): ' + form.getPublishedUrl());
}
