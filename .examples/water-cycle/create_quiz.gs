/**
 * วิธีการใช้งาน:
 * 1. คัดลอกโค้ดทั้งหมดนี้ไปวางใน Google Apps Script (https://script.google.com)
 * 2. กดสร้างโครงการใหม่ (New Project)
 * 3. ลบโค้ดเริ่มต้นออก วางสคริปต์นี้ลงไปแทน
 * 4. กดปุ่ม เรียกใช้ (Run) ด้านบน
 * 5. ระบบจะขออนุญาตสิทธิ์เข้าถึง Google Drive และ Google Forms เพื่อสร้างแบบฟอร์ม ให้กดยอมรับสิทธิ์ (Authorizations)
 * 6. ระบบจะสร้าง Google Form และให้ลิงก์ผลลัพธ์ในหน้าต่าง "บันทึกการทำงาน" (Execution Logs) ด้านล่าง
 */

function createWaterCycleQuizForm() {
  // สร้าง Google Form ใหม่
  var form = FormApp.create('แบบทดสอบ: วัฏจักรน้ำ (Water Cycle Quiz)');
  
  // ตั้งค่าให้เป็นแบบทดสอบ (Quiz) และตั้งค่าแถบความก้าวหน้า
  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setDescription('แบบทดสอบประเมินความรู้ความเข้าใจเรื่อง วัฏจักรน้ำ (Water Cycle) และปัจจัยที่มีผลกระทบจากกิจกรรมมนุษย์');
  
  // ข้อที่ 1: พลังงานขับเคลื่อนวัฏจักรน้ำ
  var item1 = form.addMultipleChoiceItem();
  item1.setTitle('1. พลังงานหลัก 2 ประการจากธรรมชาติที่เป็นตัวขับเคลื่อนหลักให้เกิดวัฏจักรน้ำ (Water Cycle) บนโลกคือข้อใด?')
       .setPoints(1)
       .setRequired(true)
       .setChoices([
         item1.createChoice('แรงดึงดูดของโลก และ แรงลมในชั้นบรรยากาศ', false),
         item1.createChoice('พลังงานความร้อนจากดวงอาทิตย์ และ แรงโน้มถ่วงของโลก', true),
         item1.createChoice('พลังงานจลน์จากคลื่นทะเล และ รังสีคอสมิกจากอวกาศ', false),
         item1.createChoice('ความกดอากาศในชั้นบรรยากาศ และ พลังงานความร้อนใต้พิภพ', false)
       ]);
  var feedback1 = FormApp.createFeedback()
                         .setText('คำอธิบายเฉลย: วัฏจักรน้ำได้รับพลังงานขับเคลื่อนหลัก 2 ส่วนคือ (1) พลังงานความร้อนจากดวงอาทิตย์ ทำให้น้ำได้รับพลังงานจนเปลี่ยนสถานะกลายเป็นไอน้ำลอยขึ้นสู่บรรยากาศ และ (2) แรงโน้มถ่วงของโลก ซึ่งทำหน้าที่ดึงดูดหยาดน้ำฟ้าให้ตกลงมา รวมถึงดึงน้ำให้ไหลตามความชันผิวดินลงสู่แหล่งน้ำและซึมลึกลงใต้ดิน')
                         .build();
  item1.setFeedbackForCorrect(feedback1);
  item1.setFeedbackForIncorrect(feedback1);

  // ข้อที่ 2: การระเหยคายน้ำ
  var item2 = form.addMultipleChoiceItem();
  item2.setTitle('2. กระบวนการใดที่เป็นผลรวมระหว่างการสูญเสียน้ำในรูปของไอน้ำจากพื้นดินและแหล่งน้ำ ร่วมกับการระเหยของน้ำที่พืชคายออกทางปากใบ?')
       .setPoints(1)
       .setRequired(true)
       .setChoices([
         item2.createChoice('การระเหยคายน้ำ (Evapotranspiration)', true),
         item2.createChoice('การซึมลงใต้ดิน (Infiltration)', false),
         item2.createChoice('การไหลบ่าบนผิวดิน (Surface Runoff)', false),
         item2.createChoice('การควบแน่น (Condensation)', false)
       ]);
  var feedback2 = FormApp.createFeedback()
                         .setText('คำอธิบายเฉลย: การระเหยคายน้ำ (Evapotranspiration) คือคำจำกัดความทางอุทกวิทยาที่ควบรวมปริมาณการหมุนเวียนน้ำส่งคืนสู่บรรยากาศผ่านการระเหย (Evaporation) จากพื้นดินและแหล่งน้ำผิวดิน ร่วมกับการคายน้ำ (Transpiration) ของพืชผ่านปากใบ (Stomata)')
                         .build();
  item2.setFeedbackForCorrect(feedback2);
  item2.setFeedbackForIncorrect(feedback2);

  // ข้อที่ 3: การควบแน่น
  var item3 = form.addMultipleChoiceItem();
  item3.setTitle('3. กระบวนการ \'ควบแน่น (Condensation)\' ในวัฏจักรน้ำ เกิดขึ้นภายใต้กลไกทางวิทยาศาสตร์ตามข้อใด?')
       .setPoints(1)
       .setRequired(true)
       .setChoices([
         item3.createChoice('เมื่อโมเลกุลน้ำผิวดินได้รับพลังงานความร้อนสูงพอที่จะทำลายพันธะไฮโดรเจนกลายเป็นแก๊สลอยสูงขึ้น', false),
         item3.createChoice('เมื่อไอน้ำในอากาศลอยขึ้นสู่ระดับสูงที่เย็นลงจนอุณหภูมิต่ำกว่าจุดน้ำค้าง สูญเสียความร้อนและเปลี่ยนสถานะกลับเป็นหยดน้ำขนาดเล็กเกาะตัวเป็นเมฆ', true),
         item3.createChoice('เมื่อเม็ดดินเหนียวดูดซับน้ำและพืชชะลอความเร็วการไหลทำให้ปริมาณไอน้ำลดลง', false),
         item3.createChoice('เมื่อมีการสูบน้ำใต้ดินมากเกินไปทำให้เกิดความดันชลศาสตร์ดึงน้ำจากทะเลเค็มเข้ามาแทนที่', false)
       ]);
  var feedback3 = FormApp.createFeedback()
                         .setText('คำอธิบายเฉลย: การควบแน่น (Condensation) เกิดขึ้นเมื่อไอน้ำลอยสูงขึ้นและเจอกับอากาศที่เย็นลงจนอากาศอิ่มตัว (ความชื้นสัมพัทธ์ 100% หรืออุณหภูมิต่ำกว่าจุดน้ำค้าง - Dew Point) ทำให้ไอน้ำสูญเสียความร้อนแฝงและเปลี่ยนกลับมาอยู่ในสถานะของเหลวเป็นละอองน้ำหรือผลึกน้ำแข็งขนาดเล็กเกาะกลุ่มกันเป็นเมฆและหมอก')
                         .build();
  item3.setFeedbackForCorrect(feedback3);
  item3.setFeedbackForIncorrect(feedback3);

  // ข้อที่ 4: การขยายตัวของเมือง
  var item4 = form.addMultipleChoiceItem();
  item4.setTitle('4. หากมีการเปลี่ยนสภาพพื้นที่ป่าไม้และพื้นดินธรรมชาติเป็น \'เมืองคอนกรีต (Urbanization)\' จะส่งผลกระทบโดยตรงต่อวัฏจักรน้ำอย่างไร?')
       .setPoints(1)
       .setRequired(true)
       .setChoices([
         item4.createChoice('กระตุ้นให้เกิดการคายน้ำและการซึมลงใต้ดินเพิ่มขึ้นในเขตเมือง', false),
         item4.createChoice('อัตราการซึมลงใต้ดิน (Infiltration) หยุดทำงานหรือลดลงอย่างรวดเร็ว ส่งผลให้น้ำไหลบ่าผิวดิน (Surface Runoff) เพิ่มขึ้นจนเสี่ยงต่อน้ำท่วมฉับพลัน', true),
         item4.createChoice('การระเหยคายน้ำรวมในบรรยากาศหนาแน่นขึ้นทำให้เกิดพายุฝนหิมะในระยะยาว', false),
         item4.createChoice('ทำให้การควบแน่นของเมฆล่าช้าลงและลดความเร็วลมใต้ดิน', false)
       ]);
  var feedback4 = FormApp.createFeedback()
                         .setText('คำอธิบายเฉลย: การสร้างเมืองคอนกรีตจะแทนที่พื้นดินที่เคยมีช่องรูพรุนธรรมชาติด้วยพื้นผิวทึบน้ำ ส่งผลให้น้ำจากหยาดน้ำฟ้าไม่สามารถไหลซึมลงใต้ดินได้ อัตราการซึม (Infiltration) จึงลดลงอย่างมากหรือหยุดทำงาน ส่งผลให้น้ำฝนสะสมและไหลนองตามแนวลาดผิวดิน (Surface Runoff) ปริมาณมากและรวดเร็ว ก่อให้เกิดปัญหาน้ำท่วมฉับพลัน (Flash Flood) ในเขตเมือง')
                         .build();
  item4.setFeedbackForCorrect(feedback4);
  item4.setFeedbackForIncorrect(feedback4);

  // ข้อที่ 5: การสูบน้ำบาดาลมากเกินขีดจำกัด
  var item5 = form.addMultipleChoiceItem();
  item5.setTitle('5. การสูบน้ำใต้ดินขึ้นมาใช้มากเกินขีดจำกัด (Groundwater Overextraction) หรือการสูบน้ำบาดาลบริเวณใกล้ชายฝั่งทะเล ส่งผลกระทบเชิงระบบตามข้อใด?')
       .setPoints(1)
       .setRequired(true)
       .setChoices([
         item5.createChoice('ทำให้ระดับน้ำทะเลปานกลางลดลงและเกิดกระแสลมพายุทะเลรุนแรงขึ้น', false),
         item5.createChoice('ระดับน้ำใต้ดินในชั้นหินอุ้มน้ำลดต่ำลงอย่างรวดเร็ว โพรงตะกอนยุบตัวก่อให้เกิดแผ่นดินทรุด และน้ำทะเลเค็มหนุนเข้าปนเปื้อนในชั้นหินอุ้มน้ำจืด', true),
         item5.createChoice('ทำให้พืชคายน้ำมากขึ้นและเพิ่มอัตราการระเหยของแหล่งน้ำจืดเหนืออ่างเก็บน้ำ', false),
         item5.createChoice('ทำให้น้ำฝนที่ตกลงมามีความเป็นกรดสูงและขัดขวางการควบแน่นของไอน้ำ', false)
       ]);
  var feedback5 = FormApp.createFeedback()
                         .setText('คำอธิบายเฉลย: การดึงน้ำบาดาลขึ้นมาใช้ในปริมาณเกินกว่าขีดจำกัดที่ธรรมชาติจะเติมน้ำทดแทนลงไปได้ (Overdrafting) ส่งผลให้ระดับน้ำบาดาลในชั้นหินอุ้มน้ำ (Aquifer) ลดลงอย่างต่อเนื่อง เมื่อช่องว่างในชั้นตะกอนขาดแรงดันน้ำคอยพยุงโครงสร้างจะทำให้ชั้นตะกอนบดอัดแน่นและเกิดดินทรุด (Land Subsidence) ในเขตเมือง ส่วนเขตชายฝั่งการสูญเสียระดับแรงดันน้ำจืดจะทำให้น้ำเค็มจากทะเลไหลย้อนหนุนเข้ามา (Saltwater Intrusion) ปนเปื้อนชั้นน้ำจืด')
                         .build();
  item5.setFeedbackForCorrect(feedback5);
  item5.setFeedbackForIncorrect(feedback5);

  // แสดงผลลิงก์ในบันทึกของสคริปต์
  Logger.log('--------------------------------------------------');
  Logger.log('สร้างแบบทดสอบ Google Form สำเร็จเรียบร้อยแล้ว!');
  Logger.log('ลิงก์สำหรับผู้สอนในการแก้ไขฟอร์ม (Edit Url): ' + form.getEditUrl());
  Logger.log('ลิงก์สำหรับให้นักเรียนใช้ทำแบบทดสอบ (Published Url): ' + form.getPublishedUrl());
  Logger.log('--------------------------------------------------');
}
