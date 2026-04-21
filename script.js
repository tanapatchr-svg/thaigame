// ===================== SOUND ENGINE =====================
const AC = (()=>{ try{ return new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; } })();
function unlockAudio(){ if(AC&&AC.state==='suspended') AC.resume(); }
document.addEventListener('click', unlockAudio, {once:true});

function playTone(type){
  if(!AC) return;
  const now = AC.currentTime;
  if(type==='correct'){
    // bright rising chord
    [[523,0],[659,0.05],[784,0.1],[1047,0.15]].forEach(([f,t])=>{
      const o=AC.createOscillator(), g=AC.createGain();
      o.connect(g); g.connect(AC.destination);
      o.frequency.value=f; o.type='sine';
      g.gain.setValueAtTime(0,now+t);
      g.gain.linearRampToValueAtTime(0.18,now+t+0.02);
      g.gain.exponentialRampToValueAtTime(0.001,now+t+0.3);
      o.start(now+t); o.stop(now+t+0.35);
    });
  } else if(type==='wrong'){
    // low buzz
    [200,180].forEach((f,i)=>{
      const o=AC.createOscillator(), g=AC.createGain();
      o.connect(g); g.connect(AC.destination);
      o.frequency.value=f; o.type='sawtooth';
      g.gain.setValueAtTime(0.2,now+i*0.1);
      g.gain.exponentialRampToValueAtTime(0.001,now+i*0.1+0.25);
      o.start(now+i*0.1); o.stop(now+i*0.1+0.3);
    });
  } else if(type==='timeout'){
    const o=AC.createOscillator(), g=AC.createGain();
    o.connect(g); g.connect(AC.destination);
    o.frequency.setValueAtTime(400,now); o.frequency.exponentialRampToValueAtTime(80,now+0.5);
    o.type='sawtooth';
    g.gain.setValueAtTime(0.25,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.5);
    o.start(now); o.stop(now+0.55);
  } else if(type==='levelup'){
    [[392,0],[523,0.12],[659,0.24],[784,0.36],[1047,0.48]].forEach(([f,t])=>{
      const o=AC.createOscillator(), g=AC.createGain();
      o.connect(g); g.connect(AC.destination);
      o.frequency.value=f; o.type='triangle';
      g.gain.setValueAtTime(0,now+t);
      g.gain.linearRampToValueAtTime(0.2,now+t+0.03);
      g.gain.exponentialRampToValueAtTime(0.001,now+t+0.35);
      o.start(now+t); o.stop(now+t+0.4);
    });
  } else if(type==='buy'){
    const o=AC.createOscillator(), g=AC.createGain();
    o.connect(g); g.connect(AC.destination);
    o.frequency.setValueAtTime(600,now); o.frequency.linearRampToValueAtTime(900,now+0.15);
    o.type='sine';
    g.gain.setValueAtTime(0.15,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.25);
    o.start(now); o.stop(now+0.3);
  } else if(type==='combo'){
    [800,1000,1200].forEach((f,i)=>{
      const o=AC.createOscillator(), g=AC.createGain();
      o.connect(g); g.connect(AC.destination);
      o.frequency.value=f; o.type='sine';
      g.gain.setValueAtTime(0,now+i*0.07);
      g.gain.linearRampToValueAtTime(0.15,now+i*0.07+0.02);
      g.gain.exponentialRampToValueAtTime(0.001,now+i*0.07+0.2);
      o.start(now+i*0.07); o.stop(now+i*0.07+0.25);
    });
  }
}

// ===================== DATA =====================
const LEVELS = [
  { name:'ปูพื้นฐาน',    ptsMul:1,   color:'#7c5cfc' },
  { name:'เริ่มท้าทาย',  ptsMul:1.3, color:'#00d4ff' },
  { name:'ระดับกลาง',   ptsMul:1.6, color:'#f39c12' },
  { name:'ขั้นสูง',      ptsMul:2.0, color:'#e74c3c' },
];

const ALL_QUESTIONS_BANK = {
  easy: [
    // Q1 - สื่อ
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'ในการจัดนิทรรศการผลงานทางศิลปะ ข้อใดจัดเป็นสื่อ?',
     opts:['ผู้ชมนิทรรศการ','ผู้จัดนิทรรศการ','สถานที่จัดนิทรรศการ','อุปกรณ์ต่างๆ ในการจัดนิทรรศการ'],
     ans:3,basePts:100,why:'สื่อ คือ สิ่งที่ใช้ในการถ่ายทอดสาร ได้แก่ อุปกรณ์ต่างๆ ในการจัดนิทรรศการ ไม่ใช่บุคคลหรือสถานที่'},
    // Q2 - การวิเคราะห์สาร
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'ข้อใดเป็นความหมายของการวิเคราะห์สารที่ถูกต้องที่สุด?',
     opts:['การรวมหรือการสร้างสารเพื่อนำไปใช้ประโยชน์','การทำความเข้าใจเกี่ยวกับสาร','การแยกเนื้อหาออกเป็นส่วนๆ โดยใคร่ครวญและไตร่ตรอง','การพิจารณาสารเพื่อหาข้อเท็จจริง'],
     ans:2,basePts:100,why:'การวิเคราะห์สาร คือ การแยกแยะเนื้อหาออกเป็นส่วนๆ อย่างมีเหตุผล โดยใคร่ครวญและไตร่ตรองเนื้อหา'},
    // Q3 - ใจความสำคัญ ธรรมชาติ
    {passage:{title:'บทอ่าน: ความมหัศจรรย์ของธรรมชาติ',text:'ความมหัศจรรย์ของธรรมชาตินั้นยังมีอยู่อีกมากมายที่เรายังค้นหาไม่พบ พืชแปลกๆ ที่มีรูปทรงแตกต่างไปจากพืชที่เราพบเห็นกันทั่วไปเป็นจำนวนมาก สัตว์อีกหลายชนิดที่ยังซุกซ่อนตัวอยู่ในซอกหลืบที่มนุษย์ยังเข้าไปไม่ถึง ยังมีสิ่งมีชีวิตอีกนานาชนิดที่นักวิทยาศาสตร์ยังไม่ได้จำแนกชนิด และมีจำนวนไม่น้อยที่สูญพันธุ์ไปก่อนการค้นพบ'},
     type:'main',typeName:'ใจความสำคัญ',typeClass:'tag-main',
     q:'ใจความสำคัญของข้อความนี้คืออะไร?',
     opts:['ความมหัศจรรย์ของธรรมชาตินั้นยังมีอีกมากที่ยังค้นหาไม่พบ','พืชแปลกๆ มีรูปทรงแตกต่างจากพืชทั่วไปเป็นจำนวนมาก','สัตว์อีกหลายชนิดที่ยังซุกซ่อนตัวอยู่ในที่มนุษย์เข้าไม่ถึง','มีสิ่งมีชีวิตจำนวนไม่น้อยที่สูญพันธุ์ไปก่อนการค้นพบ'],
     ans:0,basePts:100,why:'ประโยคแรกเป็นประโยคหลักที่ครอบคลุมทั้งข้อความ ส่วนที่เหลือเป็นรายละเอียดสนับสนุน'},
    // Q4 - ใจความสำคัญ ความตาย
    {passage:{title:'บทอ่าน: ความตาย',text:'ความตายเป็นเพียงการเดินทางไปสู่บ้านหลังใหม่ ไม่มีใครเคย "ตาย" ไปจากหัวใจของคนที่รัก ตราบใดที่เรายังระลึกถึง คนที่เรารักก็ยังคง "มีชีวิต" อยู่ตราบนั้น ไม่มีวันแตกดับไปตามกาลเวลา'},
     type:'main',typeName:'ใจความสำคัญ',typeClass:'tag-main',
     q:'ใจความสำคัญของข้อความนี้คืออะไร?',
     opts:['ความตายเป็นสิ่งที่ทุกคนต้องพบ','การตายเป็นการเปลี่ยนที่อยู่ใหม่','ผู้ตายยังคงอยู่ในใจของผู้ที่รักเขา','ผู้ตายแล้วยังมีผู้ระลึกถึงอยู่เสมอ'],
     ans:2,basePts:100,why:'ข้อความนี้ต้องการสื่อว่า คนที่เรารักแม้จะตายไปแล้ว แต่ยังคงอยู่ในใจของผู้ที่รักตราบนานเท่านาน'},
    // Q5 - ความสำคัญของการอ่าน
    {passage:null,type:'comm',typeName:'การอ่าน',typeClass:'tag-comm',
     q:'ข้อใดไม่ใช่ความสำคัญของการอ่าน?',
     opts:['เพื่อให้เป็นคนทันสมัย','เพื่อยกระดับสติปัญญาให้สูงขึ้น','เพื่อความเพลิดเพลินและเกิดความจรรโลงใจ','เพื่อแสดงเอกสารเป็นลายลักษณ์อักษรไปยังผู้อื่น'],
     ans:3,basePts:100,why:'การแสดงเอกสารเป็นลายลักษณ์อักษรไปยังผู้อื่น เป็นเรื่องของการเขียน ไม่ใช่ความสำคัญของการอ่าน'},
    // Q6 - มุมมองการเล่าเรื่อง
    {passage:null,type:'story',typeName:'การเล่าเรื่อง',typeClass:'tag-story',
     q:'"ซินดี้นำประสบการณ์ที่ตนเองเจอผีมาเล่าในรายการ The Ghost Radio" ซินดี้เล่าเรื่องในมุมมองประเภทใด?',
     opts:['มุมมองแบบบุรุษที่ 1 (First Person)','มุมมองแบบบุรุษที่ 2 (Second Person)','มุมมองแบบบุรุษที่ 3 (Third Person)','มุมมองแบบบุรุษที่ 4 (Fourth Person)'],
     ans:0,basePts:100,why:'ซินดี้เล่าประสบการณ์ของตัวเองในฐานะผู้เล่าโดยตรง จึงเป็นมุมมองบุรุษที่ 1'},
    // Q7 - องค์ประกอบสื่อดิจิทัล
    {passage:null,type:'story',typeName:'การเล่าเรื่อง',typeClass:'tag-story',
     q:'"แอลลี่ตั้งคำถามดึงดูดผู้ชม ใช้โทนเสียงที่แตกต่าง และใช้เพลงประกอบช่วยให้คอนเทนต์น่าสนใจ" แสดงว่าแอลลี่ใช้องค์ประกอบใดในการเล่าเรื่องผ่านสื่อดิจิทัล?',
     opts:['คำถามที่ช่วยเร้าความสนใจ (Dramatic question)','เพลงประกอบ (Soundtrack)','เสียง (Voice)','ถูกทุกข้อ'],
     ans:3,basePts:100,why:'แอลลี่ใช้ทั้งคำถามดึงดูด โทนเสียงที่แตกต่าง และเพลงประกอบ ซึ่งครบทั้ง 3 องค์ประกอบ'},
    // Q8 - ผู้ส่งสารและผู้รับสาร
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'หากนำการเล่าเรื่องมาเปรียบกับหลักการสื่อสาร ผู้เล่าและผู้ฟัง เป็นองค์ประกอบใดในการสื่อสาร?',
     opts:['สารและสื่อ','ผู้ส่งสารและผู้รับสาร','ผู้ส่งสารและสาร','สื่อและผู้รับสาร'],
     ans:1,basePts:100,why:'ผู้เล่า = ผู้ส่งสาร และ ผู้ฟัง = ผู้รับสาร ตามองค์ประกอบพื้นฐานของการสื่อสาร'},
    // Q9 - การอ่านแบบสำรวจ
    {passage:null,type:'comm',typeName:'การอ่าน',typeClass:'tag-comm',
     q:'"การอ่านเพื่อพิจารณาและประเมินค่าของหนังสือเบื้องต้น วิธีปฏิบัติคืออ่านเร็วๆ พลิกหน้าเร็วๆ รู้จักใช้ส่วนต่างๆ ของหนังสือที่สำคัญ" เป็นการอ่านแบบใด?',
     opts:['การอ่านแบบข้ามคำ','การอ่านแบบสำรวจ','การอ่านแบบค้นหา','การอ่านในใจ'],
     ans:1,basePts:100,why:'การอ่านแบบสำรวจ คือการอ่านเพื่อประเมินเนื้อหาโดยรวมอย่างรวดเร็ว ก่อนอ่านแบบละเอียด'},
    // Q10 - ความหมายคำนัย (ดอกฟ้า)
    {passage:null,type:'lang',typeName:'ภาษา',typeClass:'tag-lang',
     q:'ข้อใดปรากฏคำที่มีความหมายโดยนัย?',
     opts:['แม้เธอจะอยู่แห่งไหนไกลจนสุดขอบฟ้า ฉันจะไปหาเธอ','ความรักของเขาไม่สมหวังเพราะเขาหมายปองดอกฟ้า เขาต่ำต้อยเกินจะเอื้อมถึง','ถ้าคิดถึงน้อง ให้มองดูเดือนดาว สายตาของเราจะพาดถึงกันบนฟ้า','ฟ้าที่นี่โปร่งใสไร้เมฆ สีฟ้าเข้มเหมือนภาพวาด'],
     ans:1,basePts:100,why:'"ดอกฟ้า" ในที่นี้หมายโดยนัยถึงคนที่มีฐานะสูงส่งเกินเอื้อม ไม่ได้หมายถึงดอกไม้จริงๆ'},
  ],
  normal: [
    // Q1 - อุปสรรค
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'อุปสรรคของการสื่อสารที่ผู้รับสารไม่สามารถแก้ไขได้คืออะไร?',
     opts:['การใช้ระดับภาษา','ความพยายามในการรับสาร','การขจัดอคติส่วนตัว','พื้นความรู้เดิม'],
     ans:3,basePts:120,why:'พื้นความรู้เดิม (background knowledge) ของผู้รับสารเป็นสิ่งที่ผู้รับสารไม่สามารถเปลี่ยนแปลงได้ในทันที'},
    // Q2 - คุณสมบัติผู้ส่งสาร
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'ข้อใดไม่ใช่คุณสมบัติของผู้ส่งสารที่ดี?',
     opts:['พยายามเข้าใจความสามารถในการรับสารของผู้ที่ตนสื่อสารด้วย','มีเจตนาแน่ชัดที่จะให้ผู้อื่นรับรู้ความประสงค์ของตนเอง','มีความรู้ความเข้าใจเพียงพอในเนื้อหาที่จะสื่อสาร','มีปกติวิสัยสามารถบังคับความสนใจของตนให้มาอยู่ที่เรื่องที่ผู้ส่งสารกำลังนำเสนอ'],
     ans:3,basePts:120,why:'"บังคับความสนใจของตนให้มาอยู่ที่เรื่องที่ผู้ส่งสารกำลังนำเสนอ" เป็นคุณสมบัติของผู้รับสาร ไม่ใช่ผู้ส่งสาร'},
    // Q3 - ใจความ การใช้ปัญญา
    {passage:{title:'บทอ่าน: การใช้ปัญญา',text:'ในการทำอะไรลงไปควรทำด้วยปัญญา อย่าทำไปด้วยอำนาจกิเลสตัณหา ถ้าเป็นคนที่ศึกษาก็ศึกษาด้วยรู้สึกผิดชอบชั่วดี ว่ามันเป็นการสมควรอย่างยิ่งที่จะต้องศึกษา ถ้าประกอบการงานก็ต้องมีความรู้สึกผิดชอบชั่วดีว่าเป็นสิ่งที่ทุกคนควรกระทำและทำให้ดีที่สุดด้วยความเยือกเย็น ถ้าทำด้วยอำนาจปัญญาควบคุมอยู่จะไม่ใจร้อนเลย'},
     type:'main',typeName:'ใจความสำคัญ',typeClass:'tag-main',
     q:'ใจความสำคัญของข้อความนี้คืออะไร?',
     opts:['ควรทำทุกสิ่งทุกอย่างด้วยปัญญา','ควรมีความรู้สึกผิดชอบชั่วดี','ควรใช้ปัญญาจะได้ใจเย็น','กิเลสตัณหาทำให้ใจร้อน'],
     ans:0,basePts:120,why:'ข้อความนี้กล่าวถึงการทำทุกอย่างด้วยปัญญา ทั้งการเรียน การทำงาน ซึ่งเป็นใจความหลัก'},
    // Q4 - ย่อความเสื้อผ้า
    {passage:{title:'บทอ่าน: การเลือกซื้อเสื้อผ้า',text:'เสื้อผ้าเป็นสิ่งจำเป็นในชีวิตประจำวันของเรา เพราะเราใช้เสื้อผ้าปกปิดและสร้างความอบอุ่นให้แก่ร่างกาย ทั้งยังช่วยเสริมสร้างบุคลิกภาพของผู้สวมใส่ให้ดูดีขึ้นอีกด้วย การเลือกซื้อเสื้อผ้าจึงเป็นสิ่งสำคัญที่ไม่ควรมองข้าม ไม่ใช่ว่าจะเลือกตามเทรนด์อย่างเดียว ต้องดูด้วยว่าเหมาะสมกับรูปร่างและบุคลิกของเราหรือไม่ ไม่เช่นนั้น เสื้อผ้าสวยๆ สุดท้ายก็จะกลายเป็นเพียงเศษผ้า'},
     type:'main',typeName:'ย่อความ',typeClass:'tag-main',
     q:'ข้อความใดเป็นเนื้อหาย่อความที่ดีที่สุด?',
     opts:['เสื้อผ้าเป็นสิ่งจำเป็น ไม่ควรเลือกตามเทรนด์อย่างเดียว','ถ้าเลือกเสื้อผ้าไม่ดีก็จะกลายเป็นเพียงเศษผ้า','เสื้อผ้าเป็นสิ่งจำเป็นในชีวิตประจำวัน ช่วยปกปิดร่างกายและเสริมบุคลิกภาพ จึงควรเลือกให้เหมาะสมกับรูปร่างและบุคลิก','การเลือกเสื้อผ้าเป็นสิ่งสำคัญ ควรเลือกให้เหมาะสมกับรูปร่างและบุคลิก'],
     ans:2,basePts:120,why:'ย่อความที่ดีต้องครอบคลุมใจความสำคัญทั้งหมด ได้แก่ ประโยชน์ของเสื้อผ้า และหลักการเลือกซื้อ'},
    // Q5 - หลักย่อความ
    {passage:null,type:'main',typeName:'ย่อความ',typeClass:'tag-main',
     q:'นักศึกษามีวิธีการย่อความอย่างไรให้ถูกต้องตามหลักเกณฑ์?',
     opts:['อ่านแล้วขีดเส้นใต้ใจความที่คิดว่าสำคัญ','อ่านให้เข้าใจแล้วเรียบเรียงใหม่ด้วยภาษาของผู้ย่อเอง','อ่านทีละย่อหน้าแล้วเขียนเลขกำกับไว้กันลืม','นำข้อความที่เลือกว่าสำคัญมาเขียนให้ติดต่อกันจนจบเรื่อง'],
     ans:1,basePts:120,why:'การย่อความที่ถูกต้อง คือ การอ่านให้เข้าใจทั้งหมดแล้วเรียบเรียงใหม่ด้วยสำนวนและภาษาของผู้ย่อเอง'},
    // Q6 - การนำเสนอแบบสรุปความ
    {passage:null,type:'present',typeName:'การนำเสนอ',typeClass:'tag-present',
     q:'บุคคลในข้อใดเลือกใช้รูปแบบการนำเสนอแบบสรุปความ?',
     opts:['วินนำเสนอด้วยพรรณนาโวหารให้ผู้ฟังเห็นภาพตาม','วินำเสนอเนื้อหาทั้งข้อเท็จจริง ความคิดเห็น และข้อพิจารณาเป็นข้อๆ','แววบรรยายเนื้อหาอย่างละเอียด','วรรณใช้การอธิบายเหตุผลเพื่อโน้มน้าวชักจูงใจ'],
     ans:1,basePts:120,why:'การนำเสนอแบบสรุปความ คือการนำเสนอเนื้อหาสาระเป็นข้อๆ อย่างกระชับ ชัดเจน'},
    // Q7 - ความสำคัญของการนำเสนอ
    {passage:null,type:'present',typeName:'การนำเสนอ',typeClass:'tag-present',
     q:'"การนำเสนอให้ทุกคนเกิดความมุ่งมั่นสูง เมื่อทำงานเสร็จแล้วทุกคนมีส่วนในความภูมิใจ เกิดความรู้สึกว่าองค์กรเป็นของตน" เป็นความสำคัญในข้อใด?',
     opts:['ปรับความคิด','เกิดความสามัคคี','สร้างความรู้สึกเป็นเจ้าของอย่างเป็นรูปธรรม','พัฒนาคน'],
     ans:2,basePts:120,why:'ข้อความนี้กล่าวถึงการที่ผู้เล่นรู้สึกว่าองค์กรเป็นของตน ซึ่งคือการสร้างความรู้สึกเป็นเจ้าของ'},
    // Q8 - ประโยคภาษาต่างประเทศ
    {passage:null,type:'lang',typeName:'ภาษา',typeClass:'tag-lang',
     q:'ประโยคใดไม่เป็นสำนวนภาษาต่างประเทศ?',
     opts:['ประชาชนจำนวนมากมาประท้วงที่หน้าทำเนียบรัฐบาล','มันเป็นการยากที่คนเราจะเห็นว่าตนผิด','หนังสือเรียนภาษาไทยเล่มนี้ดีมากๆ','ชาวต่างชาติที่เรียนภาษาไทยมักกล่าวว่าวิชาภาษาไทยยากแก่การเรียนมากๆ'],
     ans:0,basePts:120,why:'ประโยค "ประชาชนจำนวนมากมาประท้วง..." เป็นภาษาไทยบริสุทธิ์ ส่วนอื่นมีโครงสร้างแบบภาษาต่างประเทศ'},
    // Q9 - กระบวนการอ่าน
    {passage:null,type:'comm',typeName:'การอ่าน',typeClass:'tag-comm',
     q:'"นักศึกษาอ่านคำว่า เสือ แล้วเข้าใจว่าสามารถแปลได้หลายความหมาย" เป็นกระบวนการอ่านขั้นตอนใด?',
     opts:['การรู้จักคำ','การเข้าใจความหมายของสาร','การมีปฏิกิริยาต่อสาร','การรวบรวมความคิด'],
     ans:1,basePts:120,why:'การเข้าใจว่าคำหนึ่งมีหลายความหมาย คือขั้นตอนการเข้าใจความหมายของสาร'},
    // Q10 - การอ่านค้นหา
    {passage:null,type:'comm',typeName:'การอ่าน',typeClass:'tag-comm',
     q:'การอ่านแบบใดที่ต้องใช้ความเร็วสูง และจับประเด็นเฉพาะที่ต้องการ เช่น คำบางคำ ตัวเลขบางตัว หรือความคิดบางอย่างเท่านั้น?',
     opts:['การอ่านแบบค้นหา','การอ่านแบบสำรวจ','การอ่านในใจ','การอ่านแบบข้ามคำ'],
     ans:0,basePts:120,why:'การอ่านแบบค้นหา คือการอ่านเร็วเพื่อหาข้อมูลเฉพาะเจาะจง เช่น ชื่อ วัน ตัวเลข'},
  ],
  hard: [
    // Q1 - อุปสรรค กาลเทศะ
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'สถานการณ์ใดเป็นตัวอย่างอุปสรรคการสื่อสารที่เกิดจากการใช้สื่อไม่ถูกต้องตามกาลเทศะ?',
     opts:['ปิงปิงโทรศัพท์หาอาจารย์เวลาตี 1 ครึ่ง','ชิงชิงออกแบบบัตรเชิญงานศพเป็นสีรุ้ง','ถิงถิงพูดนำเสนองานแต่มีเครื่องบินบินผ่านทำให้อาจารย์ไม่ได้ยิน','ผิงผิงไม่ทราบว่าวันนี้หยุดเรียนเพราะโทรศัพท์เอาไปซ่อม'],
     ans:0,basePts:150,why:'ปิงปิงโทรศัพท์หาอาจารย์ตี 1 ครึ่ง เป็นการใช้สื่อ (โทรศัพท์) ไม่ถูกกาลเทศะ'},
    // Q2 - สื่อสารภายในกลุ่ม
    {passage:null,type:'comm',typeName:'การสื่อสาร',typeClass:'tag-comm',
     q:'ข้อใดไม่จัดเป็นการสื่อสารภายในกลุ่ม ตามหลักการสื่อสารที่แบ่งตามกลุ่มคนที่สื่อสาร?',
     opts:['ดีดี้บรรยายให้นักศึกษาชั้นปีที่ 1 กลุ่ม 001 ฟังเรื่องการใช้ภาษาไทย','ดีด้าโต้วาทีกับเพื่อนต่างคณะที่เป็นนักศึกษาชั้นปีที่ 1 เหมือนกัน','ดีโด้พูดปราศรัยหาเสียงให้ชาวบ้านในหมู่บ้านเลือกพรรคของพวกเขา','ดีดู้เขียนจดหมายหาดีด้อเพื่อเล่าเรื่องตอนตนเองมาอยู่กรุงเทพฯ'],
     ans:2,basePts:150,why:'การพูดปราศรัยหาเสียงแก่ชาวบ้านในหมู่บ้าน เป็นการสื่อสารมวลชน ไม่ใช่สื่อสารภายในกลุ่ม'},
    // Q3 - ใช้คำผิดความหมาย
    {passage:null,type:'lang',typeName:'ภาษา',typeClass:'tag-lang',
     q:'ข้อใดใช้คำผิดความหมาย?',
     opts:['ลูกเสือปฏิญาณตนว่าจะจงรักภักดีต่อพระมหากษัตริย์','นักเรียนมีปฏิกิริยาต่อต้านระเบียบที่กำหนดให้ตัดผมสั้น','การผัดวันประกันพรุ่งเป็นปฏิปักษ์ต่อความเจริญก้าวหน้า','นักเรียนที่มาแข่งขันตอบปัญหาวันนี้ล้วนมีปฏิญาณไหวพริบดี'],
     ans:3,basePts:150,why:'"ปฏิญาณ" หมายถึงการสาบานหรือให้คำมั่น ไม่ใช่ "ปฏิภาณ" (ไหวพริบ) ควรใช้คำว่า "ปฏิภาณ" ในประโยคนี้'},
    // Q4 - ย่อความกี่ย่อหน้า
    {passage:null,type:'main',typeName:'ย่อความ',typeClass:'tag-main',
     q:'หากเรื่องที่ต้องการย่อความมีเนื้อเรื่อง 10 ย่อหน้า ควรย่อความอย่างไร?',
     opts:['ย่อให้เหลือเพียง 1 ย่อหน้า','ย่อให้เหลือครึ่งหนึ่งหรือ 5 ย่อหน้า','ย่อให้ครบ 10 ย่อหน้าเหมือนเดิม','ย่อให้เหลือมากกว่า 3 ย่อหน้า'],
     ans:1,basePts:150,why:'หลักการย่อความ คือ ควรย่อให้เหลือเนื้อหาสำคัญประมาณครึ่งหนึ่งของต้นฉบับ'},
    // Q5 - ไม่ควรทำเมื่อนำเสนอตลก
    {passage:null,type:'present',typeName:'การนำเสนอ',typeClass:'tag-present',
     q:'ข้อใดไม่ควรกระทำเมื่อต้องการนำเสนอด้วยความตลกขบขัน?',
     opts:['ไม่นำเรื่องตลกจืดชืดหรือมุกฝืดมาเล่า','เลือกเรื่องที่มีขนาดสั้น','การก้าวร้าวต่อตัวผู้พูดเอง','การก้าวร้าวต่อผู้ฟัง'],
     ans:3,basePts:150,why:'การก้าวร้าวต่อผู้ฟัง เป็นสิ่งที่ไม่ควรทำอย่างยิ่ง เพราะจะทำให้ผู้ฟังไม่พอใจและบรรยากาศเสีย'},
    // Q6 - ผู้ฟังวัยชรา
    {passage:null,type:'present',typeName:'การนำเสนอ',typeClass:'tag-present',
     q:'หากผู้ฟังอยู่ในวัยชรา ไม่ควรเตรียมเรื่องแบบใดมานำเสนอ?',
     opts:['เรื่องที่ไม่ซ้ำซากจำเจ เนื้อหาแปลกใหม่','เรื่องที่แฝงไปด้วยคุณธรรม','เรื่องความทรงจำในอดีต','เรื่องชื่อเสียงของวงศ์ตระกูล'],
     ans:0,basePts:150,why:'ผู้ฟังวัยชราชอบฟังเรื่องที่คุ้นเคย เช่น ความทรงจำในอดีต คุณธรรม หรือวงศ์ตระกูล ไม่ชอบเรื่องแปลกใหม่'},
    // Q7 - รายงานการประชุม
    {passage:null,type:'doc',typeName:'การเขียน',typeClass:'tag-doc',
     q:'"การประชุมรัฐสภา" ควรใช้วิธีจดรายงานการประชุมแบบใด?',
     opts:['จดอย่างย่อ','จดอย่างละเอียดทุกคำพูด','จดแต่เหตุและมติ','จดอย่างสั้น'],
     ans:1,basePts:150,why:'การประชุมรัฐสภาเป็นการประชุมสำคัญที่ต้องบันทึกทุกถ้อยคำพูดไว้อย่างละเอียดครบถ้วน'},
    // Q8 - คำในรายงานการประชุม
    {passage:null,type:'doc',typeName:'การเขียน',typeClass:'tag-doc',
     q:'"คำในวงเล็บ: (การแสดงความคิดเห็น) / (เห็นชอบ) / (โต้แย้ง)" คำใดใช้แทนได้ถูกต้องตามลำดับในรายงานการประชุม?',
     opts:['ถกเถียง, เห็นด้วย, คัดค้าน','ถกเถียง, สนับสนุน, คัดค้าน','อภิปราย, สนับสนุน, คัดค้าน','อภิปราย, มติ, สนับสนุนและคัดค้าน'],
     ans:2,basePts:150,why:'"อภิปราย" เป็นคำทางการแทน "การแสดงความคิดเห็น", "สนับสนุน" แทน "เห็นชอบ", "คัดค้าน" แทน "โต้แย้ง"'},
    // Q9 - Climax
    {passage:null,type:'story',typeName:'การเล่าเรื่อง',typeClass:'tag-story',
     q:'"ขั้นตอนที่ความขัดแย้งพุ่งไปถึงขีดสุด เป็นจุดสูงสุดของเรื่อง ตัวละครถูกบีบให้เลือกแก้ไขปัญหาที่หนักหนาที่สุด" เป็นขั้นตอนใดในโครงสร้างโครงเรื่อง?',
     opts:['การเริ่มเรื่อง (Exposition)','การพัฒนาเหตุการณ์ (Rising Action)','ภาวะวิกฤต (Climax)','การยุติของเรื่องราว (Ending)'],
     ans:2,basePts:150,why:'Climax หรือ ภาวะวิกฤต คือจุดสูงสุดของความขัดแย้งในเรื่อง ก่อนที่จะคลี่คลายในตอนท้าย'},
    // Q10 - โน้มน้าวใจ
    {passage:null,type:'present',typeName:'การนำเสนอ',typeClass:'tag-present',
     q:'"การรณรงค์ให้ร่วมมือแก้ไขปัญหา เช่น การต่อต้านยาเสพติด การชักชวนบริจาคเพื่อกิจกรรมกุศล" เป็นการโน้มน้าวใจเพื่อวัตถุประสงค์ใด?',
     opts:['เพื่อให้มีความเห็นคล้อยตาม','เพื่อให้เกิดการกระทำ','เพื่อกระตุ้นความรู้สึก','ถูกทุกข้อ'],
     ans:1,basePts:150,why:'การรณรงค์ให้ร่วมมือและการชักชวนบริจาค มีเป้าหมายให้เกิดการกระทำจริง'},
  ]
};

function buildQuestions(difficulty) {
  const bank = ALL_QUESTIONS_BANK[difficulty];
  // Shuffle the bank and take all 10
  const shuffled = [...bank].sort(() => Math.random() - 0.5);
  // Assign levels: Q1-3=lv1, Q4-6=lv2, Q7-8=lv3, Q9-10=lv4
  return shuffled.map((q, i) => ({
    ...q,
    lv: i < 3 ? 1 : i < 6 ? 2 : i < 8 ? 3 : 4
  }));
}

let ALL_QUESTIONS = [];

// ===================== STATE =====================
let diff='normal';
const diffCfg={easy:{lives:5,time:45,mul:1},normal:{lives:3,time:25,mul:1.5},hard:{lives:2,time:15,mul:2}};
let score=0,lives=0,combo=0,maxCombo=0,correct=0;
let curIdx=0,curLv=1,answered=false;
let timerVal=0,timerMax=0,timerInt=null;
let lastPassage=null,timeBonusEarned=0;
let shuffledAnsIdx=0,shuffledOptsCount=4;
let puExtraTime=0, puHintUsed=false, puShield=false;

// ===================== PERSISTENT COINS & INVENTORY =====================
function loadCoins(){ return parseInt(localStorage.getItem('wordraid_coins')||'0'); }
function saveCoins(v){ localStorage.setItem('wordraid_coins',v); }
function loadInv(){ try{ return JSON.parse(localStorage.getItem('wordraid_inv')||'{}'); }catch(e){ return {}; } }
function saveInv(v){ localStorage.setItem('wordraid_inv',JSON.stringify(v)); }
let coins = loadCoins();
let inventory = loadInv();

// ===================== NAV =====================
function show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); document.getElementById(id).classList.add('active'); }
function selectDiff(d,el){ diff=d; document.querySelectorAll('.diff-card').forEach(c=>c.classList.remove('selected')); el.classList.add('selected'); }
function goMenu(){ coins=loadCoins(); inventory=loadInv(); renderMenuCoins(); show('titleScreen'); }
function renderMenuCoins(){ const el=document.getElementById('menuCoinsDisplay'); if(el) el.textContent=coins; }

// ===================== PLAYER NAME =====================
let playerName = localStorage.getItem('wordraid_name') || '';

function saveName(){
  const val = document.getElementById('nameInput').value.trim();
  if(!val){ document.getElementById('nameInput').style.borderColor='#e74c3c'; return; }
  playerName = val;
  localStorage.setItem('wordraid_name', playerName);
  document.getElementById('nameOverlay').classList.remove('show');
  updatePlayerCard();
  renderMenuCoins();
  // Only start game if we came from start button (flag)
  if(window._startAfterName){ window._startAfterName=false; startGame(); }
}

function promptName(){
  if(playerName){ startGame(); return; }
  window._startAfterName = true;
  openNameEdit();
}
// name input enter key handled in DOMContentLoaded below

// ===================== HOME CONFIRM =====================
function confirmHome(){
  stopTimer();
  document.getElementById('confirmOverlay').classList.add('show');
}
function closeConfirm(){
  document.getElementById('confirmOverlay').classList.remove('show');
  if(!answered) startTimer(); // resume timer
}
function doGoMenu(){
  document.getElementById('confirmOverlay').classList.remove('show');
  stopTimer();
  goMenu();
}

// ===================== SCOREBOARD =====================
// ================= SCORE SYSTEM PRO =================
function normalizeName(name){
  return (name || '').trim().toLowerCase();
}

function getScores(){
  try {
    return JSON.parse(localStorage.getItem('wordraid_scores') || '[]');
  } catch(e){
    return [];
  }
}

function saveScore(finalScore){
  let scores = getScores();

  const newScore = {
    name: playerName || 'ไม่ระบุชื่อ',
    norm: normalizeName(playerName || 'ไม่ระบุชื่อ'),
    score: finalScore,
    diff: currentDifficulty,
    date: new Date().toLocaleDateString('th-TH')
  };

  let idx = scores.findIndex(s => 
    s.norm === newScore.norm && s.diff === newScore.diff
  );

  if(idx !== -1){
    if(newScore.score > scores[idx].score){
      scores[idx] = newScore;
    }
  } else {
    scores.push(newScore);
  }

  // เรียงคะแนน
  scores.sort((a,b)=>b.score-a.score);

  // เอาแค่ Top 10
  scores = scores.slice(0,10);

  localStorage.setItem('wordraid_scores', JSON.stringify(scores));
}
function loadScores(){ try{ return JSON.parse(localStorage.getItem('wordraid_scores')||'[]'); }catch(e){ return []; } }
function saveScore(entry){ const arr=loadScores(); arr.push(entry); arr.sort((a,b)=>b.score-a.score); localStorage.setItem('wordraid_scores', JSON.stringify(arr)); }
let sbFilter = 'all';
function showScoreboard(fromResult){
  sbFilter='all';
  document.querySelectorAll('.sb-tab').forEach(t=>t.classList.remove('active'));
  document.querySelector('.sb-tab').classList.add('active');
  renderSB();
  show('scoreboardScreen');
}
function filterSB(f, el){
  sbFilter=f;
  document.querySelectorAll('.sb-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  renderSB();
}
function renderSB(){
  const arr = loadScores().filter(e=> sbFilter==='all' || e.diff===sbFilter);
  const list = document.getElementById('sbList');
  if(!arr.length){ list.innerHTML='<div class="sb-empty">ยังไม่มีคะแนน<br>มาเล่นกันเถอะ! 🎮</div>'; return; }
  const medals=['🥇','🥈','🥉'];
  const classes=['gold','silver','bronze'];
  const diffLabel={easy:'EASY',normal:'NORMAL',hard:'HARD'};
  list.innerHTML = arr.slice(0,20).map((e,i)=>`
    <div class="sb-entry ${classes[i]||''}">
      <div class="sb-rank">${medals[i]||'#'+(i+1)}</div>
      <div>
        <div class="sb-name">${e.name}</div>
        <div class="sb-detail">${diffLabel[e.diff]||e.diff} · ถูก ${e.correct}/10 · คอมโบ x${e.combo} · ${new Date(e.date).toLocaleDateString('th-TH')}</div>
      </div>
      <div class="sb-score">${e.score.toLocaleString()}</div>
    </div>`).join('');
}

// ===================== START =====================
function startGame(){
  coins=loadCoins(); inventory=loadInv();
  score=0;combo=0;maxCombo=0;correct=0;curIdx=0;curLv=1;answered=false;lastPassage=null;
  puExtraTime=0;puHintUsed=false;puShield=false;
  if((inventory.shield||0)>0){ puShield=true; inventory.shield--; saveInv(inventory); }
  lives=diffCfg[diff].lives;
  // Build question set from selected difficulty
  ALL_QUESTIONS = buildQuestions(diff);
  renderHUD();
  show('gameScreen');
  renderQ();
}

// ===================== HUD =====================
function renderHUD(){
  saveCoins(coins);
  document.getElementById('hudScore').textContent=score.toLocaleString();
  document.getElementById('hudCoins').textContent=coins;
  const lh=document.getElementById('hudLives');
  lh.innerHTML='';
  const maxL=diffCfg[diff].lives;
  for(let i=0;i<maxL;i++){
    const h=document.createElement('span');
    h.className='heart'+(i>=lives?' lost':'');
    h.textContent='❤️';
    lh.appendChild(h);
  }
  const lvData=getLvData(curLv);
  document.getElementById('hudLevel').textContent='LV.'+curLv;
  document.getElementById('hudLevel').style.color=lvData.color;
  document.getElementById('lvTag').textContent='LV '+curLv;
  document.getElementById('lvName').textContent=lvData.name;
  document.getElementById('lvPts').textContent='ข้อ '+(curIdx+1)+' / '+ALL_QUESTIONS.length;
  const cc=document.getElementById('hudCombo');
  if(combo>=2){cc.classList.add('show');document.getElementById('comboX').textContent='x'+combo;}
  else cc.classList.remove('show');
  // powerup bar
  const pb=document.getElementById('powerupBar');
  pb.innerHTML='';
  if(puExtraTime>0){ const b=document.createElement('span'); b.className='pu-badge'; b.textContent='⏱️ +'+puExtraTime+'วิ ข้อถัดไป'; pb.appendChild(b); }
  if(puShield){ const b=document.createElement('span'); b.className='pu-badge'; b.textContent='🛡️ โล่ป้องกัน'; pb.appendChild(b); }
}
function getLvData(lv){ return LEVELS[Math.min(lv-1,LEVELS.length-1)]; }

// ===================== TIMER =====================
function startTimer(){
  clearInterval(timerInt);
  timerMax=diffCfg[diff].time+(puExtraTime||0);
  puExtraTime=0;
  timerVal=timerMax;
  updateTimerBar();
  timerInt=setInterval(()=>{
    timerVal-=0.1;
    if(timerVal<=0){ timerVal=0; updateTimerBar(); onTimeout(); clearInterval(timerInt); }
    else updateTimerBar();
  },100);
}
function updateTimerBar(){
  const pct=Math.max(0,timerVal/timerMax*100);
  const fill=document.getElementById('timerFill');
  fill.style.width=pct+'%';
  fill.style.background=pct>50?'#7c5cfc':pct>25?'#f39c12':'#e74c3c';
}
function stopTimer(){ clearInterval(timerInt); }

// ===================== RENDER Q =====================
function renderQ(){
  if(curIdx>=ALL_QUESTIONS.length){ showResult(); return; }
  const q=ALL_QUESTIONS[curIdx];
  answered=false; timeBonusEarned=0; puHintUsed=false;

  if(q.lv>curLv){ curLv=q.lv; showLvOverlay(curLv); return; }
  renderHUD();

  const pw=document.getElementById('passageWrap');
  if(q.passage){
    lastPassage=q.passage;
    pw.innerHTML=`<div class="passage-box" style="animation:fadeUp 0.3s ease both">
      <div class="passage-top"><span class="passage-chip">บทอ่าน</span><span class="passage-title-text">${q.passage.title}</span></div>
      <div class="passage-body">${q.passage.text}</div></div>`;
  } else if(lastPassage){
    pw.innerHTML=`<div class="passage-box" style="opacity:0.55;animation:fadeUp 0.3s ease both">
      <div class="passage-top"><span class="passage-chip" style="opacity:0.6">บทอ่าน (ต่อ)</span><span class="passage-title-text" style="font-size:12px;color:var(--text3)">${lastPassage.title}</span></div></div>`;
  } else { pw.innerHTML=''; }

  const mul=diffCfg[diff].mul*getLvData(curLv).ptsMul;
  const pts=Math.round(q.basePts*mul);
  document.getElementById('qNumBadge').textContent=curIdx+1;
  document.getElementById('qTag').className='q-tag '+q.typeClass;
  document.getElementById('qTag').textContent=q.typeName;
  document.getElementById('qPts').textContent='+'+pts;
  document.getElementById('qText').textContent=q.q;
  document.getElementById('feedbackBox').className='feedback-box';
  document.getElementById('feedbackBox').innerHTML='';
  const btnN=document.getElementById('btnNextQ');
  btnN.className='btn-next-q'; btnN.onclick=nextQuestion;
  document.getElementById('timeBonusTxt').textContent='';

  // Shuffle
  const indices=[0,1,2,3];
  for(let i=indices.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [indices[i],indices[j]]=[indices[j],indices[i]]; }
  const shuffledOpts=indices.map(i=>q.opts[i]);
  const newAns=indices.indexOf(q.ans);
  shuffledAnsIdx=newAns; shuffledOptsCount=shuffledOpts.length;

  const oa=document.getElementById('optsArea');
  const KEYS=['ก','ข','ค','ง'];
  oa.innerHTML=shuffledOpts.map((o,i)=>`
    <button class="opt-btn" id="opt${i}" data-idx="${indices[i]}">
      <span class="opt-key">${KEYS[i]}</span><span>${o}</span>
    </button>`).join('');
  shuffledOpts.forEach((_,i)=>{ document.getElementById('opt'+i).addEventListener('click',()=>choose(i,shuffledAnsIdx,shuffledOptsCount)); });

  document.getElementById('qBox').style.animation='none';
  requestAnimationFrame(()=>{ document.getElementById('qBox').style.animation='fadeUp 0.3s ease both'; });
  startTimer();
  window.scrollTo({top:0,behavior:'smooth'});
}

// ===================== CHOOSE =====================
function choose(i,correctIdx,numOpts){
  if(answered) return;
  answered=true;
  stopTimer();

  const q=ALL_QUESTIONS[curIdx];
  const mul=diffCfg[diff].mul*getLvData(curLv).ptsMul;
  const basePts=Math.round(q.basePts*mul);
  const timeBonus=Math.round((timerVal/timerMax)*basePts*0.5);

  for(let j=0;j<numOpts;j++){
    const btn=document.getElementById('opt'+j);
    btn.disabled=true;
    if(j===correctIdx) btn.classList.add(j===i?'correct':'reveal-correct');
    else if(j===i) btn.classList.add('wrong');
  }

  const fb=document.getElementById('feedbackBox');
  if(i===correctIdx){
    playTone('correct');
    combo++; correct++;
    if(combo>maxCombo) maxCombo=combo;
    const comboBonus=combo>=2?Math.round(basePts*(combo-1)*0.2):0;
    const total=basePts+timeBonus+comboBonus;
    score+=total;
    // coins = 10% of pts earned
    const earned=Math.round(total*0.1);
    coins+=earned;

    fb.className='feedback-box ok show';
    let fbHTML=`<div class="feedback-title">✓ ถูกต้อง! +${total} แต้ม &nbsp;🪙+${earned}</div>${q.why}`;
    if(timeBonus>0) fbHTML+=`<br><span style="color:var(--cyan);font-size:12px">⚡ โบนัสเวลา +${timeBonus}</span>`;
    if(comboBonus>0) fbHTML+=` &nbsp;<span style="color:var(--gold);font-size:12px">🔥 คอมโบ x${combo} +${comboBonus}</span>`;
    fb.innerHTML=fbHTML;

    const chosenBtn=document.getElementById('opt'+i);
    const r=chosenBtn.getBoundingClientRect();
    burstParticles(r.left+r.width/2,r.top+window.scrollY+r.height/2);
    if(combo>=2){ showStreakBadge(combo); playTone('combo'); }
    popScore('+'+total,'#f5c842');
  } else {
    if(puShield){
      // shield absorbs the hit
      puShield=false;
      playTone('buy');
      fb.className='feedback-box timeout show';
      fb.innerHTML=`<div class="feedback-title">🛡️ โล่ช่วยไว้! ไม่เสียชีวิต</div>${q.why}`;
    } else {
      playTone('wrong');
      combo=0; lives--;
      fb.className='feedback-box bad show';
      fb.innerHTML=`<div class="feedback-title">✗ ผิด — เสียชีวิต 1</div>${q.why}`;
      document.getElementById('qBox').classList.remove('shake');
      void document.getElementById('qBox').offsetWidth;
      document.getElementById('qBox').classList.add('shake');
      popScore('-1 ❤️','#e74c3c');
    }
  }

  renderHUD();
  document.getElementById('timeBonusTxt').textContent='';
  const btnN=document.getElementById('btnNextQ');
  btnN.className='btn-next-q show';
  if(lives<=0){ btnN.textContent='ดูผล 💀'; btnN.onclick=showGameOver; }
  else if(curIdx>=ALL_QUESTIONS.length-1){ btnN.textContent='ดูผลคะแนน ›'; btnN.onclick=nextQuestion; }
  else { btnN.textContent='ถัดไป ›'; btnN.onclick=nextQuestion; }
}

// ===================== TIMEOUT =====================
function onTimeout(){
  if(answered) return;
  answered=true;

  // visual flash
  const fl=document.getElementById('timeoutFlash');
  fl.classList.remove('bang');
  void fl.offsetWidth;
  fl.classList.add('bang');

  playTone('timeout');

  if(puShield){
    puShield=false;
    const fb=document.getElementById('feedbackBox');
    fb.className='feedback-box timeout show';
    const q=ALL_QUESTIONS[curIdx];
    fb.innerHTML=`<div class="feedback-title">🛡️ โล่ช่วยไว้! — หมดเวลาแต่ไม่เสียชีวิต</div>${q.why}`;
    for(let j=0;j<shuffledOptsCount;j++){ const btn=document.getElementById('opt'+j); btn.disabled=true; if(j===shuffledAnsIdx) btn.classList.add('reveal-correct'); }
  } else {
    combo=0; lives--;
    for(let j=0;j<shuffledOptsCount;j++){ const btn=document.getElementById('opt'+j); btn.disabled=true; if(j===shuffledAnsIdx) btn.classList.add('reveal-correct'); }
    const q=ALL_QUESTIONS[curIdx];
    const fb=document.getElementById('feedbackBox');
    fb.className='feedback-box timeout show';
    fb.innerHTML=`<div class="feedback-title">⏱ หมดเวลา — เสียชีวิต 1</div>${q.why}`;
    document.getElementById('qBox').classList.remove('shake');
    void document.getElementById('qBox').offsetWidth;
    document.getElementById('qBox').classList.add('shake');
  }

  renderHUD();
  const btnN=document.getElementById('btnNextQ');
  btnN.className='btn-next-q show';
  if(lives<=0){ btnN.textContent='ดูผล 💀'; btnN.onclick=showGameOver; }
  else { btnN.textContent='ถัดไป ›'; btnN.onclick=nextQuestion; }
}

function nextQuestion(){
  if(lives<=0){ showGameOver(); return; }
  curIdx++; renderQ();
}

// ===================== SHOP =====================
const SHOP={
  life:  { cost:200, icon:'❤️', label:'เพิ่มชีวิต', desc:'+1 ชีวิต (สูงสุด 5)' },
  time:  { cost:150, icon:'⏱️', label:'เพิ่มเวลา', desc:'+15 วิ ข้อถัดไป' },
  hint:  { cost:100, icon:'💡', label:'คำใบ้', desc:'ตัดตัวเลือกผิด 1 ข้อ' },
  shield:{ cost:300, icon:'🛡️', label:'โล่ป้องกัน', desc:'ผิดครั้งถัดไป ไม่เสียชีวิต' },
};

// inGame=true when opening shop from game screen
let shopInGame=false;

function openShop(inGame){
  shopInGame=!!inGame;
  coins=loadCoins(); inventory=loadInv();
  renderShopUI();
  document.getElementById('shopOverlay').classList.add('show');
}
function closeShop(){
  document.getElementById('shopOverlay').classList.remove('show');
  if(shopInGame) renderHUD();
  else renderMenuCoins();
}

function renderShopUI(){
  document.getElementById('shopCoinsDisplay').textContent=coins;
  document.getElementById('shopMsg').textContent='';
  const grid=document.getElementById('shopGrid');
  grid.innerHTML='';
  for(const id in SHOP){
    const item=SHOP[id];
    const qty=(inventory[id]||0);
    const canAfford=coins>=item.cost;
    // Determine if item is in use (active power-up during game)
    const inUse=(id==='shield'&&puShield&&shopInGame)||(id==='hint'&&puHintUsed&&shopInGame);
    const div=document.createElement('div');
    div.className='shop-item'+(inUse?' sold-out':'');
    div.id='si-'+id;
    if(qty>0){
      // Has item in inventory — show use button
      div.innerHTML=`
        <div class="shop-item-icon">${item.icon}</div>
        <div class="shop-item-name">${item.label}</div>
        <div class="shop-item-desc">${item.desc}</div>
        <div style="display:flex;gap:6px;align-items:center;justify-content:center;margin-top:4px;">
          <span style="background:rgba(46,204,113,0.15);border:1px solid rgba(46,204,113,0.3);border-radius:6px;padding:2px 8px;font-size:12px;color:#2ecc71;font-weight:700;">มี ${qty}</span>
          ${shopInGame?`<button onclick="useItem('${id}')" style="background:var(--green);color:#fff;border:none;border-radius:6px;padding:3px 10px;font-family:'Kanit',sans-serif;font-size:12px;font-weight:700;cursor:pointer;">ใช้</button>`:''}
        </div>
        <div class="shop-item-price" style="margin-top:4px;">🪙 ${item.cost} / ชิ้น</div>`;
    } else {
      // No item — show buy button with price
      div.innerHTML=`
        <div class="shop-item-icon">${item.icon}</div>
        <div class="shop-item-name">${item.label}</div>
        <div class="shop-item-desc">${item.desc}</div>
        <div class="shop-item-price">🪙 ${item.cost}</div>`;
    }
    if(!inUse){
      div.style.cursor='pointer';
      div.addEventListener('click', ()=>buyItem(id));
    }
    grid.appendChild(div);
  }
}

function buyItem(id){
  const item=SHOP[id];
  const msg=document.getElementById('shopMsg');
  if(coins<item.cost){ msg.style.color='#e74c3c'; msg.textContent='เหรียญไม่พอ! ต้องการ 🪙'+item.cost; return; }
  coins-=item.cost;
  saveCoins(coins);
  inventory[id]=(inventory[id]||0)+1;
  saveInv(inventory);
  playTone('buy');
  msg.style.color='#2ecc71';
  msg.textContent='✓ ซื้อ '+item.label+' สำเร็จ! (มี '+(inventory[id])+' ชิ้น)';
  renderShopUI();
  if(shopInGame) renderHUD();
  else renderMenuCoins();
}

function useItem(id){
  const msg=document.getElementById('shopMsg');
  if((inventory[id]||0)<=0){ msg.style.color='#e74c3c'; msg.textContent='ไม่มีของในถุง!'; return; }
  inventory[id]--;
  saveInv(inventory);
  playTone('buy');
  msg.style.color='#2ecc71';

  if(id==='life'){
    if(lives>=5){ msg.textContent='ชีวิตเต็มแล้ว!'; inventory[id]++; saveInv(inventory); return; }
    lives++; msg.textContent='✓ ได้ชีวิตเพิ่ม 1!';
  } else if(id==='time'){
    puExtraTime+=15; msg.textContent='✓ ข้อถัดไปได้เวลาเพิ่ม +15 วิ!';
  } else if(id==='hint'){
    if(answered){ msg.textContent='ใช้ได้เฉพาะตอนยังไม่ตอบ!'; inventory[id]++; saveInv(inventory); return; }
    let removed=0;
    for(let j=0;j<shuffledOptsCount&&removed<1;j++){
      if(j!==shuffledAnsIdx){
        const btn=document.getElementById('opt'+j);
        if(btn&&!btn.disabled&&!btn.classList.contains('dim-hint')){
          btn.style.opacity='0.25'; btn.style.pointerEvents='none';
          removed++;
        }
      }
    }
    puHintUsed=true;
    msg.textContent='✓ ตัดตัวเลือกผิด 1 ข้อออก!';
  } else if(id==='shield'){
    if(puShield){ msg.textContent='มีโล่อยู่แล้ว!'; inventory[id]++; saveInv(inventory); return; }
    puShield=true;
    msg.textContent='✓ โล่ป้องกัน พร้อมใช้งาน!';
  }
  renderShopUI();
  renderHUD();
}

// ===================== LEVEL OVERLAY =====================
const LV_TRADEOFFS = [
  null, // lv1 has no overlay
  { timeCut: 5,  ptsMul: 1.3, timeDesc: 'เวลาต่อข้อลดลง 5 วิ', ptsDesc: 'แต้มทุกข้อ x1.3' },
  { timeCut: 5,  ptsMul: 1.6, timeDesc: 'เวลาต่อข้อลดลงอีก 5 วิ', ptsDesc: 'แต้มทุกข้อ x1.6' },
  { timeCut: 5,  ptsMul: 2.0, timeDesc: 'เวลาต่อข้อลดลงอีก 5 วิ', ptsDesc: 'แต้มทุกข้อ x2.0 🔥' },
];
function showLvOverlay(lv){
  const data=getLvData(lv);
  const trade=LV_TRADEOFFS[Math.min(lv-1,LV_TRADEOFFS.length-1)];
  playTone('levelup');
  document.getElementById('lpNum').textContent=lv;
  document.getElementById('lpName').textContent=data.name;
  if(trade){
    document.getElementById('lpTimePenalty').textContent='⚡ ยากขึ้น';
    document.getElementById('lpTimeDesc').textContent=trade.timeDesc;
    document.getElementById('lpPointsBonus').textContent='💰 ได้มากขึ้น';
    document.getElementById('lpPointsDesc').textContent=trade.ptsDesc;
  }
  document.getElementById('lvOverlay').classList.add('show');
}
function closeLvOverlay(){ document.getElementById('lvOverlay').classList.remove('show'); renderQ(); }

// ===================== PARTICLES =====================
function burstParticles(x,y){
  const colors=['#7c5cfc','#f5c842','#2ecc71','#00d4ff','#ff6b6b'];
  for(let i=0;i<14;i++){
    const el=document.createElement('div');
    el.className='particle';
    const size=6+Math.random()*8;
    el.style.cssText=`width:${size}px;height:${size}px;background:${colors[i%colors.length]};left:${x}px;top:${y}px;--tx:${(Math.random()-0.5)*160}px;--ty:${-60-Math.random()*120}px`;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),800);
  }
}

// ===================== STREAK =====================
let streakTimeout=null;
function showStreakBadge(c){
  const labels=['','','🔥 ดีมาก!','⚡ สุดยอด!','💥 เทพ!','🌟 ไม่มีใครสู้!'];
  const label=labels[Math.min(c,labels.length-1)];
  if(!label) return;
  const ex=document.querySelector('.streak-badge'); if(ex) ex.remove();
  clearTimeout(streakTimeout);
  const el=document.createElement('div');
  el.className='streak-badge';
  el.innerHTML=`${label} <span style="font-size:11px;opacity:0.8">x${c} combo</span>`;
  document.body.appendChild(el);
  streakTimeout=setTimeout(()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),300); },1500);
}

// ===================== SCORE POP =====================
function popScore(txt,color){
  const el=document.createElement('div');
  el.className='score-pop'; el.textContent=txt; el.style.color=color; el.style.fontSize='22px';
  const r=document.getElementById('hudScore').getBoundingClientRect();
  el.style.left=r.left+'px'; el.style.top=(r.top+window.scrollY-20)+'px';
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),900);
}

// ===================== RESULT =====================
function showResult(){
  const pct=Math.round(correct/ALL_QUESTIONS.length*100);
  let rank,grade;
  if(pct===100){rank='🏆';grade='เซียนภาษาไทย!';}
  else if(pct>=80){rank='🥇';grade='ยอดเยี่ยม!';}
  else if(pct>=60){rank='🥈';grade='ทำได้ดี!';}
  else if(pct>=40){rank='🥉';grade='พอใช้ได้';}
  else{rank='📚';grade='ฝึกเพิ่มนะ';}
  document.getElementById('resRank').textContent=rank;
  document.getElementById('resGrade').textContent=grade;
  document.getElementById('resFinalScore').textContent=score.toLocaleString();
  document.getElementById('statCorrect').textContent=correct+'/'+ALL_QUESTIONS.length;
  document.getElementById('statCombo').textContent='x'+maxCombo;
  document.getElementById('statLevel').textContent=curLv;
  const rc=document.getElementById('resCoins'); if(rc) rc.textContent=loadCoins();
  // Save to scoreboard
  saveScore({name:playerName||'ไม่ระบุชื่อ',score,correct,combo:maxCombo,diff,date:Date.now()});
  show('resultScreen');
}
function showGameOver(){
  document.getElementById('goScore').textContent=score.toLocaleString();
  document.getElementById('goProgress').textContent='ผ่านไปแล้ว '+correct+' / '+ALL_QUESTIONS.length+' ข้อ';
  const gc=document.getElementById('goCoins'); if(gc) gc.textContent=loadCoins();
  // Save to scoreboard (even partial)
  saveScore({name:playerName||'ไม่ระบุชื่อ',score,correct,combo:maxCombo,diff,date:Date.now()});
  show('gameoverScreen');
}

// ===================== INIT =====================
function openNameEdit(){
  document.getElementById('nameOverlay').classList.add('show');
  document.getElementById('nameInput').value = playerName || '';
  setTimeout(()=>document.getElementById('nameInput').focus(), 250);
}

function updatePlayerCard(){
  const card = document.getElementById('playerCardName');
  const avatar = document.getElementById('playerAvatar');
  if(playerName){
    card.textContent = playerName;
    // Pick emoji avatar based on first char
    const emojis = ['🐯','🦁','🐉','🦊','🐼','🦋','🌟','🔥','⚡','🎯'];
    const idx = playerName.charCodeAt(0) % emojis.length;
    avatar.textContent = emojis[idx];
  } else {
    card.textContent = 'กดเพื่อใส่ชื่อ';
    avatar.textContent = '👤';
  }
}

window.addEventListener('DOMContentLoaded',()=>{
  coins=loadCoins(); inventory=loadInv();
  renderMenuCoins();
  updatePlayerCard();
  document.getElementById('nameInput').addEventListener('keydown',(e)=>{ if(e.key==='Enter') saveName(); });
});