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
  var form = FormApp.create('แบบทดสอบ: ทฤษฎีคอร์ดเชิงลึก (7th, Tensions & Functions)');
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบเพื่อวัดความรู้ความเข้าใจเกี่ยวกับทฤษฎีคอร์ด 7th สัญลักษณ์คอร์ด โครงสร้างโน้ตสีสัน Tensions และฟังก์ชันอารมณ์เพลง (Tonic, Subdominant, Dominant)');

  // คำถามข้อที่ 1
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('คอร์ดในกลุ่มฟังก์ชัน "Dominant (โดมิแนนท์)" เช่น คอร์ด V7 (G7) ทำหน้าที่อย่างไรในบทเพลง?')
       .setChoices([
         item1.createChoice('สร้างความตึงเครียดสูงสุดเพื่อกระตุ้นหูผู้ฟังให้รู้สึกอยากฟังการคลายเข้าสู่คอร์ด Tonic (I)', true),
         item1.createChoice('ทำหน้าที่เป็นคอร์ดความผ่อนคลายลอยตัวที่สุดในเพลงสำหรับจบเพลง', false),
         item1.createChoice('ให้ความรู้สึกมั่นคงปลอดภัยและเปรียบเสมือนบ้านจุดเริ่มต้นเพลง', false),
         item1.createChoice('ทำหน้าที่ปิดเสียงเบสทั้งหมดของบทเพลงชั่วคราว', false)
       ])
       .setPoints(1);
  var feedback1 = FormApp.createFeedback()
                         .setText('ฟังก์ชัน Dominant (เช่น คอร์ด V7) มีหน้าที่สร้างพลังงานความตึงเครียดสูงสุด (Tension) ซึ่งเป็นแรงดึงดูดทางประสาทสัมผัสที่จะพาหูของผู้ฟังกลับเข้าสู่ความมั่นคงของคอร์ด Tonic (I)')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // คำถามข้อที่ 2
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('โครงสร้างสูตรตัวเลขโน้ตของคอร์ด Major 7th (เช่น Cmaj7) ประกอบด้วยโน้ตตัวใดบ้างนับจาก Root?')
       .setChoices([
         item2.createChoice('1 - 3 - 5 - 7 (Root, Major 3rd, Perfect 5th, Major 7th)', true),
         item2.createChoice('1 - 3 - 5 - ♭7 (Root, Major 3rd, Perfect 5th, Minor 7th)', false),
         item2.createChoice('1 - ♭3 - 5 - ♭7 (Root, Minor 3rd, Perfect 5th, Minor 7th)', false),
         item2.createChoice('1 - ♭3 - ♭5 - ♭7 (Root, Minor 3rd, Diminished 5th, Minor 7th)', false)
       ])
       .setPoints(1);
  var feedback2 = FormApp.createFeedback()
                         .setText('คอร์ด Major 7th (Maj7) ประกอบด้วยสูตรโน้ต 1 - 3 - 5 - 7 ให้เสียงหรูหรา ฝันๆ และผ่อนคลาย สไตล์เพลงป๊อปสากลและแจ๊ส')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // คำถามข้อที่ 3
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('คอร์ดประเภท Half-Diminished 7th (สัญลักษณ์ m7♭5 เช่น Cm7♭5) มีสูตรโครงสร้างโน้ตตรงกับข้อใด?')
       .setChoices([
         item3.createChoice('1 - ♭3 - ♭5 - ♭7', true),
         item3.createChoice('1 - 3 - 5 - ♭7', false),
         item3.createChoice('1 - ♭3 - 5 - 7', false),
         item3.createChoice('1 - 3 - 5 - 7', false)
       ])
       .setPoints(1);
  var feedback3 = FormApp.createFeedback()
                         .setText('คอร์ด m7♭5 (Half-Diminished 7th) ประกอบด้วย 1 - ♭3 - ♭5 - ♭7 ให้เสียงเศร้า ลึลับ นิยมใช้ส่งเข้าหาคอร์ด Minor หลักในทางเดินคอร์ด ii - V - i')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // คำถามข้อที่ 4
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('ตัวเลขสีสัน (Tensions & Extensions) เช่น 9th, 11th, 13th มีความสัมพันธ์เชิงคู่เสียงกับโน้ตขั้นบันไดปกติอย่างไร?')
       .setChoices([
         item4.createChoice('9th คือโน้ตตัวที่ 2 ในคู่แปดสูง, 11th คือโน้ตตัวที่ 4, และ 13th คือโน้ตตัวที่ 6', true),
         item4.createChoice('9th คือโน้ตตัวที่ 9 ในสเกลไมเนอร์เท่านั้น', false),
         item4.createChoice('9th คือโน้ตตัวเบสต่ำสุดของคอร์ด', false),
         item4.createChoice('13th คือโน้ตตัวที่ 3 ในคอร์ดไตรแอค', false)
       ])
       .setPoints(1);
  var feedback4 = FormApp.createFeedback()
                         .setText('ตัวเลข Tensions คือโน้ตขยายขอบเขตเหนือน้ำหนักคอร์ด 7th โดย 9th = โน้ตตัวที่ 2 (2 + 7), 11th = โน้ตตัวที่ 4 (4 + 7), และ 13th = โน้ตตัวที่ 6 (6 + 7) ในสเกล')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // คำถามข้อที่ 5
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('คอร์ด Dominant 7th ที่เติม Altered Tension ♯9 (เช่น C7♯9) นิยมเรียกกันในวงการดนตรีร็อคและฟังก์ว่าอย่างไร?')
       .setChoices([
         item5.createChoice('Hendrix Chord (คอร์ดเฮนดริกซ์)', true),
         item5.createChoice('Jazz Ballad Chord', false),
         item5.createChoice('Spanish Gypsy Chord', false),
         item5.createChoice('Magic 4 Chord', false)
       ])
       .setPoints(1);
  var feedback5 = FormApp.createFeedback()
                         .setText('คอร์ด 7(♯9) หรือ Hendrix Chord โด่งดังจากมือกีต้าร์ Jimi Hendrix (เช่น เพลง Purple Haze) ซึ่งเป็นคอร์ดที่มีทั้งความเปรี้ยวซ่าของ ♯9 และแรงดึงของ Dominant 7th')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  Logger.log('สร้างแบบทดสอบเรียบร้อยแล้ว!');
  Logger.log('ลิงก์สำหรับเข้าแก้ไขแบบฟอร์ม (สำหรับครู): ' + form.getEditUrl());
  Logger.log('ลิงก์สำหรับนำไปใช้ตอบจริง (สำหรับนักเรียน): ' + form.getPublishedUrl());
}
