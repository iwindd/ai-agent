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
  var form = FormApp.create('แบบทดสอบ: คอร์ดผ่าน (Passing Chords)');
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบเพื่อวัดความรู้ความเข้าใจเกี่ยวกับหน้าที่และการใช้งานคอร์ดส่งผ่าน (Passing Chords) ประเภทต่างๆ ในทฤษฎีดนตรีและการเรียบเรียงเสียงประสาน');

  // คำถามข้อที่ 1
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('คอร์ดผ่าน (Passing Chord) ทำหน้าที่หลักอย่างไรในการเรียบเรียงเสียงดนตรี?')
       .setChoices([
         item1.createChoice('ทำหน้าที่เป็นคอร์ดหลักที่ใช้เล่นแช่น้ำหนักจังหวะนานหลายๆ ห้องเพลง', false),
         item1.createChoice('เป็นสะพานเชื่อมเสียงระหว่างคอร์ดหลักสองคอร์ดเพื่อลดความกระโดดของเบสไลน์และแนวเสียงประสาน', true),
         item1.createChoice('ทำหน้าที่บล็อกคลื่นเสียงรบกวนภายนอกจากสายเปล่าของกีต้าร์', false),
         item1.createChoice('มีไว้เพื่อทดสอบเสียงแหลมสูงสุดของสายกีต้าร์โปร่ง', false)
       ])
       .setPoints(1);
  var feedback1 = FormApp.createFeedback()
                         .setText('คอร์ดผ่านทำหน้าที่เป็นตัวเชื่อมหรือสะพานระหว่างคอร์ดหลักสองคอร์ด ช่วยเกลี่ยเสียงเบสให้อยู่ในระดับขั้นบันไดที่สมูทและน่าดึงดูดใจผู้ฟัง')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // คำถามข้อที่ 2
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('สัดส่วนความยาวจังหวะ (Rhythmic Duration) ของคอร์ดผ่าน โดยทั่วไปมีลักษณะอย่างไรเมื่อเทียบกับคอร์ดหลัก?')
       .setChoices([
         item2.createChoice('คอร์ดผ่านต้องดีดลากเสียงให้ยาวเป็นสองเท่าของคอร์ดปกติเสมอ', false),
         item2.createChoice('คอร์ดผ่านมักถูกเล่นอย่างรวดเร็วและมีความยาวสั้นกว่าคอร์ดหลัก เพื่อรีบส่งเข้าคอร์ดเป้าหมาย', true),
         item2.createChoice('ทั้งสองคอร์ดต้องมีความยาวจังหวะเคาะเท่ากันเป๊ะในทุกห้องเพลง', false),
         item2.createChoice('คอร์ดผ่านจะไม่ได้รับอนุญาตให้ออกเสียงโน้ตเบสต่ำสุด', false)
       ])
       .setPoints(1);
  var feedback2 = FormApp.createFeedback()
                         .setText('เนื่องจากคอร์ดผ่านไม่ได้ตั้งเป็นหลักในโครงสร้างหลักของคีย์เพลง จึงมีฐานะเป็นเพียงทางผ่านสั้นๆ มักเล่นเพียง 1-2 จังหวะเคาะ (เช่น บีตที่ 3 หรือ 4 ในห้อง 4/4) ก่อนเข้าบาร์ถัดไป')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // คำถามข้อที่ 3
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('ในการเปลี่ยนคอร์ดจาก C ไป Dm ข้อใดคือคอร์ดผ่านประเภท Diminished ที่นิยมนำมาแทรกเพื่อไต่เสียงเบสครึ่งเสียงขึ้น (Ascending Chromatic)?')
       .setChoices([
         item3.createChoice('คอร์ด C#dim', true),
         item3.createChoice('คอร์ด G#dim', false),
         item3.createChoice('คอร์ด F#dim', false),
         item3.createChoice('คอร์ด D#dim', false)
       ])
       .setPoints(1);
  var feedback3 = FormApp.createFeedback()
                         .setText('คอร์ด C#dim มีโน้ตเบสคือ C# ซึ่งอยู่ระหว่างกลางของโน้ตเบส C (ของคอร์ด C) และโน้ตเบส D (ของคอร์ด Dm) การแทรก C#dim จึงสร้างแนวเดินเบสสะพานครึ่งเสียง C -> C# -> D ที่ไพเราะมาก')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // คำถามข้อที่ 4
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('จากตัวอย่างการเปลี่ยนคอร์ด Em ➔ Ebm ➔ Dm คอร์ด Ebm ทำหน้าที่เป็นคอร์ดผ่านประเภทใด?')
       .setChoices([
         item4.createChoice('Diatonic Passing Chord (คอร์ดผ่านปกติในสเกล)', false),
         item4.createChoice('Chromatic Passing Chord (คอร์ดผ่านโครมาติกสไลด์คู่ขนานขาลง)', true),
         item4.createChoice('Diminished Ascent Passing Chord (คอร์ดดิมินิชต์ขาขึ้น)', false),
         item4.createChoice('คอร์ดปิดเสียงกีต้าร์ชั่วคราว (Mute)', false)
       ])
       .setPoints(1);
  var feedback4 = FormApp.createFeedback()
                         .setText('คอร์ด Ebm ถูกแทรกเพื่อทำหน้าที่เลื่อนจับรูปฟอร์มเดิม (Parallel slide) ลงทีละครึ่งเสียงจาก Em สู่ Dm ถือเป็นคอร์ดผ่านสไตล์โครมาติกขาลงยอดนิยมของสไตล์บลูส์และแจ๊สป๊อป')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // คำถามข้อที่ 5
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('ข้อใดแสดงการเดินแนวเสียงเบสไลน์ (Bassline) แบบโครมาติกครึ่งเสียงเพื่อเชื่อมต่อคอร์ด C ไปหา Dm ได้นุ่มนวลและสอดคล้องที่สุด?')
       .setChoices([
         item5.createChoice('C -> G -> D', false),
         item5.createChoice('C -> F -> D', false),
         item5.createChoice('C -> C# -> D', true),
         item5.createChoice('C -> B -> D', false)
       ])
       .setPoints(1);
  var feedback5 = FormApp.createFeedback()
                         .setText('การเดินเบส C -> C# -> D เป็นระยะการขยับครึ่งขั้นเสียง (Half-step) โครมาติกสืบเนื่องกัน ซึ่งเป็นระยะการขยับเสียงที่นุ่มนวลที่สุดในการลื่นไหลแนวเบส')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  Logger.log('สร้างแบบทดสอบเรียบร้อยแล้ว!');
  Logger.log('ลิงก์สำหรับเข้าแก้ไขแบบฟอร์ม (สำหรับครู): ' + form.getEditUrl());
  Logger.log('ลิงก์สำหรับนำไปใช้ตอบจริง (สำหรับนักเรียน): ' + form.getPublishedUrl());
}
