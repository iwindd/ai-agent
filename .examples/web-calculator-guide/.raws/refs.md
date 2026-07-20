# คู่มืออ้างอิง: วิธีสร้างเครื่องคิดเลขด้วย HTML, CSS, JavaScript

คู่มือนี้รวบรวมเนื้อหาและแนวทางสำหรับการสร้างเครื่องคิดเลขบนเว็บ (Standard Web Calculator) เหมาะสำหรับนักเรียนระดับ ม.ปลาย หรือ ปวช. ที่ต้องการเรียนรู้พื้นฐานการพัฒนาเว็บ (Web Development)

## 1. โครงสร้างหน้าเว็บ (HTML: HyperText Markup Language)
HTML ทำหน้าที่เป็นโครงกระดูกของเครื่องคิดเลข โดยแบ่งส่วนประกอบหลักดังนี้:
- **คอนเทนเนอร์ (Container):** กล่องหลักที่ห่อหุ้มเครื่องคิดเลขทั้งหมด มักใช้แท็ก `<div>` เพื่อจัดกลุ่ม
- **หน้าจอแสดงผล (Display Screen):** ส่วนที่ใช้แสดงตัวเลขที่กดและผลลัพธ์ มักใช้แท็ก `<div>` หรือ `<input type="text" readonly>` (เพื่อไม่ให้ผู้ใช้พิมพ์ตัวอักษรได้)
- **แผงปุ่มกด (Button Pad):** แท็ก `<button>` สำหรับตัวเลข (0-9), เครื่องหมายดำเนินการ (Operators: +, -, *, /), ปุ่มล้างค่า (Clear/AC), และปุ่มคำนวณผลลัพธ์ (Equals: =)

*คำศัพท์เทคนิค (Terminology):*
- DOM (Document Object Model) - โครงสร้างของหน้าเว็บที่ JavaScript สามารถเข้ามาปรับเปลี่ยนได้
- Attributes - คุณลักษณะของแท็ก เช่น `class="btn"`, `id="display"`

## 2. การตกแต่งและจัดวางเลย์เอาต์ (CSS: Cascading Style Sheets)
CSS ทำให้เครื่องคิดเลขมีความสวยงามและจัดเรียงตัวได้เป็นระเบียบ
- **การจัดวางเลย์เอาต์ (Layout):** ขอแนะนำให้ใช้ **CSS Grid** (`display: grid;`) เนื่องจากเหมาะอย่างยิ่งสำหรับการจัดปุ่มกดเครื่องคิดเลขให้เป็นตาราง หรือใช้ **Flexbox** (`display: flex;`) ในการจัดตำแหน่งกล่องเครื่องคิดเลขให้อยู่กึ่งกลางหน้าจอ (Centering)
- **การตกแต่งปุ่ม (Button Styling):** การใส่ระยะห่าง (Padding), ความโค้งมนของขอบ (Border-radius), และเงา (Box-shadow) เพื่อให้ปุ่มดูมีมิติ
- **สถานะการโต้ตอบ (Interactive States):** การใช้ Pseudo-classes เช่น `:hover` (เมื่อเอาเมาส์ชี้) หรือ `:active` (เมื่อคลิกปุ่ม) เพื่อให้ผู้ใช้รู้ว่ากำลังกดปุ่มอยู่

*คำศัพท์เทคนิค (Terminology):*
- Responsive Design - การออกแบบที่รองรับขนาดหน้าจอต่างๆ
- Grid Template Columns - การกำหนดสัดส่วนความกว้างของคอลัมน์ใน CSS Grid

## 3. การเขียนตรรกะและการทำงาน (JavaScript)
JavaScript คือสมองที่ทำให้เครื่องคิดเลขสามารถคำนวณได้จริง
- **การเลือกอิลิเมนต์ (DOM Selection):** ใช้คำสั่งเช่น `document.querySelector()` เพื่อดึงปุ่มและหน้าจอมาใช้งานในโค้ด
- **การดักจับเหตุการณ์ (Event Listeners):** ใช้ `addEventListener('click', ...)` เพื่อรอรับคำสั่งเมื่อผู้ใช้กดปุ่ม
- **การเก็บสถานะ (State Management):** การสร้างตัวแปรเพื่อเก็บ "ตัวเลขก่อนหน้า (Previous Operand)", "ตัวเลขปัจจุบัน (Current Operand)", และ "เครื่องหมายดำเนินการ (Operator)"
- **การอัปเดตหน้าจอ (Display Updating):** การนำค่าจากตัวแปรไปแสดงบนหน้าจอทุกครั้งที่มีการกดปุ่ม

**ข้อควรระวังเรื่องการประเมินผลลัพธ์ (Calculating Results) และ `eval()`:**
บทความสอนหลายแห่งมักใช้ฟังก์ชัน `eval('2+2')` เพื่อคำนวณผลลัพธ์ทันที แต่ **`eval()` ถือเป็นช่องโหว่ด้านความปลอดภัย (Security Risk)** ในการพัฒนาซอฟต์แวร์จริง เนื่องจากมันสามารถรันโค้ดอันตรายใดๆ ก็ได้ แนวทางที่ปลอดภัยกว่าสำหรับการเรียนรู้คือ:
1. **การคำนวณด้วย Switch/Case หรือ If/Else (ปลอดภัยที่สุด):** แยกตัวเลขสองตัวและตัวดำเนินการ แล้วจับคู่ใน `switch (operator)` เช่น `case '+': return a + b;` วิธีนี้เป็นแนวทางที่ดีที่สุดในการฝึกวิธีคิดเชิงตรรกะ (Algorithmic Thinking)
2. **การใช้ `Function('return ' + expression)()`:** เป็นทางเลือกที่จำกัดขอบเขต (Scope) ได้ดีกว่า `eval()` เล็กน้อยหากต้องการประเมินผลสตริง (String Evaluation) แต่ก็ยังไม่แนะนำสำหรับระบบที่ให้ผู้ใช้พิมพ์อิสระ
3. **การสร้าง Custom Parser:** เขียนฟังก์ชันแยกตัวเลขและเครื่องหมายออกจากกันด้วยตนเอง (สำหรับนักเรียนที่มีพื้นฐานแม่นยำ)

*คำศัพท์เทคนิค (Terminology):*
- Variables / Constants - ตัวแปรที่เก็บค่า
- Functions - ชุดคำสั่งที่เรียกใช้ซ้ำได้

## 4. ข้อผิดพลาดทั่วไปและกรณีขอบข่าย (Edge Cases)
เครื่องคิดเลขที่ดีต้องจัดการกรณีที่ไม่ได้คาดคิด (Bugs) ได้:
- **การหารด้วยศูนย์ (Division by Zero):** ใน JavaScript `1 / 0` จะได้ค่า `Infinity` ควรเขียนเช็คด้วย `if (divisor === 0)` เพื่อแสดงข้อความ "Error" หรือ "ไม่สามารถหารด้วยศูนย์ได้"
- **การใส่จุดทศนิยมซ้ำซ้อน (Multiple Decimals):** เช่นกด `1.2.3` ต้องมีโค้ดเช็คว่าถ้ามี `.` ในตัวเลขปัจจุบันแล้ว (เช่นใช้ `includes('.')`) ให้เพิกเฉยต่อการกดจุดซ้ำ
- **การกดเครื่องหมายติดกัน (Consecutive Operators):** เช่น `5 ++ 5` หรือ `5 * / 2` โปรแกรมควรเขียนทับเครื่องหมายเดิมด้วยเครื่องหมายใหม่ล่าสุด แทนที่จะต่อสตริงกัน

---

## 5. แหล่งอ้างอิงและการค้นคว้าเพิ่มเติม (References)
[1] FreeCodeCamp: How to build a calculator - https://www.freecodecamp.org/news/how-to-build-an-html-calculator-app-from-scratch/
[2] MDN Web Docs (Introduction to DOM) - https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction
[3] W3Schools: CSS Grid Layout - https://www.w3schools.com/css/css_grid.asp
[4] W3Schools: JavaScript Switch Statement - https://www.w3schools.com/js/js_switch.asp
[5] MDN Web Docs: Never use eval()! - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval#never_use_eval!
[6] CSS-Tricks: A Complete Guide to Flexbox - https://css-tricks.com/snippets/css/a-guide-to-flexbox/
[7] DEV Community: Building a Simple Calculator with HTML, CSS, and JS - https://dev.to/shantanu_jana/how-to-build-a-simple-calculator-using-html-css-and-javascript-22lo
[8] JavaScript.info: Switch statement - https://javascript.info/switch
