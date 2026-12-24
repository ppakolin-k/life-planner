# Life Planner design system

เปิดดูได้ที่ `index.html` ในโฟลเดอร์นี้ ทุกหัวข้อมีรหัส (F, C, T, R) ใช้อ้างอิงเวลา comment ได้

## How it stays in step with the app
- สไตล์ทั้งหมดอยู่ใน `../index.html` ที่เดียว หน้า Style guide คัดลอกมาตอน build ห้ามแก้ใน `design-system/index.html`
- แก้แอปหรือแก้ `guide.html` แล้วรันจากโฟลเดอร์ `life-planner`: `python3 design-system/build.py`
- `fonts/` คือ IBM Plex Sans Thai และ Inter ตัวจริงจาก Google Fonts (สัญญาอนุญาต OFL) ฝังใน Style guide ตอน build เพื่อให้เห็นฟอนต์จริงเสมอ
- `seed.js` เป็นข้อมูลสมมติทั้งหมด ห้ามใส่ข้อมูลจริง เพราะ repo เป็น public

## Foundations
| | ค่าที่ใช้ได้ |
|---|---|
| Type | 12, 14, 16, 20, 28, 48 px (`--f1` ถึง `--f6`) |
| Spacing | 4, 8, 12, 16, 24, 40 px (`--g0` ถึง `--g5`), ขอบในการ์ดใหญ่ `--gp` |
| Corners | 4, 6, 8, 12 px และ pill (`--r-s`, `--r-m`, `--r`, `--r-l` เฉพาะเมนูลอย, `--r-p`) |
| Colour | ใช้ชื่อเสมอ เช่น `--cobalt`, `--dng` ห้ามใส่รหัสสีใหม่ในหน้า |

ข้อยกเว้นที่ตั้งใจ: หัวหน้าเพจและตัวเลขใหญ่ยืดตามจอ, ตัวเลข 72 px ในการ์ด Movement, กระดาษโน้ตมุม 2 px

## Templates
| รหัส | Template | ใช้กับ |
|---|---|---|
| T1 | Every page | ทุกหน้า |
| T2 | Full-page form | Life area |
| T3 | Popup form | Goal, Project, Task, Routine, Library, Workout, Challenge, Recipe, Batch |
| T4 | Confirm popup | ก่อนลบ |
| T5 | Overview with details | Life wheel |
| T6 | Canvas | Vision board |
| T7 | List (ร่าง) | Goals, Projects, Library |
| T8 | Detail (ร่าง) | Goal, Project, Recipe |
| T9 | Calendar and tables (ร่าง) | Today, Plan, Year, Habits |

## Rules
1. **Popup เป็นหลัก** ใช้เต็มหน้าเมื่อต้องเห็นภาพหรือปรับค่าระหว่างกรอก
2. ปุ่มใน popup อยู่แถบติดล่าง ปุ่มในหน้าเต็มอยู่บรรทัดหัวข้อ ขวามือ
3. การ์ดกว้างเต็มพื้นที่ ขอบในเท่ากันทุกด้าน เรื่องเดียวกันอยู่การ์ดเดียวกัน
4. สิ่งที่แก้ได้มีปุ่ม Edit ให้เห็น
5. การเพิ่มเปิดฟอร์มของตัวเอง ยกเว้น Task ที่พิมพ์ในรายการได้ทันที
6. ยืนยันก่อนลบทุกครั้ง
7. `*` เฉพาะช่องที่ต้องกรอก และต้องบังคับจริงตอนบันทึก ไม่เขียน optional ในชื่อช่อง
8. Badge ใช้เลือกหัวข้อ ปุ่มเพิ่มเป็น badge เส้นประต่อท้าย
9. ไม่มีเงา ไม่มีกรอบดำตอนพิมพ์ ไม่มีแถบเตือนสีเหลือง
10. ไม่ใช้อารมณ์เป็นคะแนน และไม่ใช้คำที่ทำให้รู้สึกผิด
11. ทางไปหน้าเต็มอยู่ที่หัวการ์ดของเรื่องนั้น เป็นลิงก์ See more ไม่มีกรอบ ขวาสุด คำอธิบายสั้นอยู่ใต้หัวข้อ ไม่วางบนหัวหน้าเพจ
12. Dropdown วันที่ และเวลา ใช้ตัวเลือกของเราเอง (C11 ถึง C14, โครงจาก Ant Design) วิธีใช้: เขียน `<select>`, `<input type="date">` หรือ `type="time"` ตามปกติ แอปแปลงให้เอง โค้ดอยู่ระหว่าง `/*PICKERS*/` ใน `../index.html`
13. วันเริ่มกับวันจบของเรื่องเดียวกันเป็นช่องเดียวแบบ Date range (C14) เก็บข้อมูลแยกสองค่าเหมือนเดิม

## Known gaps
- Habits: เพิ่มแล้วแทรกรายการเปล่าทันที และชื่อแก้ได้โดยไม่มีปุ่ม Edit (ขัดข้อ 4 และ 5)
- ระยะห่างเล็กๆ ภายใน component บางจุดยังเป็น 6, 10, 14 px
