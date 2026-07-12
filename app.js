document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DATA GENERATION & SETUP
    // ----------------------------------------------------

    // Generate exactly 20 Alcoholic drinks (hardcoded as specified)
    const alcoholList = [
        "เบียร์ช้าง", "เบียร์ลีโอ", "เบียร์สิงห์", "เบียร์ไฮเนเก้น", 
        "เบียร์อาซาฮี", "เบียร์ไทเกอร์", "เบียร์บัดไวเซอร์", "เบียร์โฮการ์เด้น",
        "รีเจนซี่", "หงส์ทอง", "เบลนด์ 285", "เบลนด์ 285 ซิกเนเจอร์", 
        "แสงโสม", "แม่โขง", "รวงข้าว", 
        "จอห์นนี่ วอล์กเกอร์ เรด เลเบิล", "จอห์นนี่ วอล์กเกอร์ แบล็ก เลเบิล", 
        "จอห์นนี่ วอล์กเกอร์ โกลด์ เลเบิล", "แจ็ค แดเนียลส์", "เจมสัน"
    ];

    // Exactly 100 Non-Alcoholic drinks (as specified)
    const drinksList = [
        "น้ำเปล่า", "น้ำแร่", "น้ำแข็งเปล่า", "โค้ก", "โค้กไม่มีน้ำตาล", 
        "เป๊ปซี่", "เป๊ปซี่ไม่มีน้ำตาล", "สไปรท์", "แฟนต้าน้ำส้ม", "แฟนต้าน้ำแดง", 
        "แฟนต้าน้ำเขียว", "ลิปตันไอซ์ที", "น้ำแดงโซดา", "น้ำเขียวโซดา", "น้ำแดงมะนาวโซดา",
        "ชาไทยเย็น", "ชาไทยปั่น", "ชาดำเย็น", "ชามะนาว", "ชามะนาวโซดา", 
        "ชาเขียวเย็น", "ชาเขียวปั่น", "ชาเขียวมะนาว", "ชาเขียวน้ำผึ้งมะนาว", 
        "ชาเขียวมัทฉะเย็น", "มัทฉะลาเต้เย็น", "มัทฉะลาเต้ปั่น", "ชาพีชเย็น", "ชาลิ้นจี่เย็น", "ชาแอปเปิลเย็น",
        "กาแฟโบราณเย็น", "กาแฟโบราณปั่น", "โอเลี้ยง", "โอเลี้ยงยกล้อ", "เนสกาแฟเย็น", 
        "เนสกาแฟปั่น", "เอสเปรสโซเย็น", "เอสเปรสโซปั่น", "อเมริกาโนเย็น", "อเมริกาโนน้ำผึ้ง", 
        "อเมริกาโนน้ำผึ้งมะนาว", "ลาเต้เย็น", "ลาเต้ปั่น", "คาปูชิโนเย็น", "คาปูชิโนปั่น", 
        "มอคค่าเย็น", "มอคค่าปั่น", "คาราเมลมัคคิอาโตเย็น", "คาราเมลมัคคิอาโตปั่น", "กาแฟโอรีโอปั่น",
        "นมสดเย็น", "นมสดปั่น", "นมสดคาราเมล", "นมสดน้ำผึ้ง", "นมชมพูเย็น", 
        "นมชมพูปั่น", "นมเขียวเย็น", "นมเขียวปั่น", "โกโก้เย็น", "โกโก้ปั่น", 
        "โอวัลตินเย็น", "โอวัลตินปั่น", "ไมโลเย็น", "ไมโลปั่น", "นมสดโอรีโอปั่น", 
        "โกโก้โอรีโอปั่น", "นมสดปีโป้ปั่น", "โยเกิร์ตปีโป้ปั่น", "อะโวคาโดปั่นนมสด", "อะโวคาโดน้ำผึ้งปั่น",
        "น้ำส้ม", "น้ำมะนาว", "น้ำมะพร้าว", "น้ำแตงโม", "น้ำสับปะรด", 
        "น้ำแอปเปิล", "น้ำองุ่น", "น้ำฝรั่ง", "น้ำลิ้นจี่", "น้ำเสาวรส", 
        "น้ำบ๊วย", "น้ำบ๊วยมะนาว", "น้ำผึ้งมะนาว", "น้ำผึ้งมะนาวโซดา", "น้ำมะนาวโซดา",
        "แตงโมปั่น", "สับปะรดปั่น", "มะพร้าวปั่นนมสด", "มะนาวปั่น", "ส้มปั่น", 
        "กล้วยปั่นนมสด", "มะม่วงปั่น", "สตรอว์เบอร์รีปั่น", "เสาวรสปั่น", "ลิ้นจี่ปั่น", 
        "อะโวคาโดกล้วยปั่น", "อะโวคาโดโยเกิร์ตปั่น", "สมูทตี้สตรอว์เบอร์รี", "สมูทตี้มะม่วง", "ผลไม้รวมปั่น"
    ];

    // Generate exactly 325 Food items
    function generateFoods() {
        const foodsSet = new Set([
            "ข้าวกะเพราหมูกรอบ", "ข้าวกะเพราหมูสับ", "ข้าวกะเพราไก่", "ข้าวกะเพราเนื้อ", "ข้าวกะเพรากุ้ง", 
            "ต้มยำกุ้งน้ำข้น", "ต้มยำกุ้งน้ำใส", "ข้าวผัดปู", "ข้าวผัดกุ้ง", "ข้าวผัดหมู", 
            "แกงเขียวหวานไก่", "แกงส้มชะอมกุ้ง", "แกงเผ็ดหมู", "ข้าวขาหมู", "ข้าวหน้าเป็ด", 
            "ข้าวหมูแดง", "ข้าวหมูกรอบ", "ข้าวมันไก่", "ข้าวมันไก่ทอด", "ก๋วยเตี๋ยวเรือน้ำตก", 
            "ก๋วยเตี๋ยวต้มยำกุ้ง", "บะหมี่เกี๊ยวหมูแดง", "ราดหน้าหมูหมัก", "ผัดซีอิ๊วหมู", 
            "ส้มตำไทย", "ส้มตำปูปลาร้า", "ลาบหมู", "น้ำตกหมู", "ยำวุ้นเส้นรวมมิตร", 
            "ยำมาม่าทะเล", "ต้มจืดเต้าหู้หมูสับ", "ผัดผักบุ้งไฟแดง", "ข้าวไข่เจียวหมูสับ", 
            "ข้าวไข่ข้นกุ้ง", "สุกี้น้ำรวมมิตร", "สุกี้แห้งหมู", "หอยทอด", "ผัดไทยกุ้งสด", 
            "คั่วกลิ้งหมู", "ผัดฉ่าทะเล", "ปลาหมึกผัดผงกะหรี่", "ปูนิ่มผัดผงกะหรี่", 
            "แกงจืดตำลึงหมูบะช่อ", "ต้มแซ่บกระดูกอ่อน", "เล้งแซ่บ", "แกงมัสมั่นเนื้อ", 
            "แกงกะหรี่ไก่", "ข้าวผัดอเมริกัน", "ยำเกาเหลาทะเล", "สเต็กหมู", "สเต็กเนื้อ", "สลัดผักรวม",
            "แกงพะแนงหมู", "แกงพะแนงไก่", "แกงพะแนงเนื้อ", "แกงเขียวหวานหมู", "แกงเขียวหวานเนื้อ", 
            "แกงเขียวหวานลูกชิ้นปลา", "แกงเผ็ดไก่", "แกงเผ็ดเป็ดย่าง", "แกงคั่วสับปะรดกุ้ง", 
            "แกงคั่วหอยขม", "แกงคั่วหมูย่างใบชะพลู", "แกงมัสมั่นไก่", "แกงกะหรี่หมู", 
            "แกงเทโพหมูสามชั้น", "แกงเทโพปลาเค็ม", "แกงรัญจวนหมู", "แกงส้มผักรวมกุ้ง", 
            "แกงส้มปลาช่อน", "แกงส้มปลากะพง", "แกงส้มมะละกอกุ้ง", "แกงส้มดอกแคกุ้ง", 
            "แกงส้มยอดมะพร้าวกุ้ง", "แกงส้มไข่ปลาเรียวเซียว", "แกงส้มใต้ปลากะพง", "แกงส้มใต้กุ้ง", 
            "ต้มข่าไก่", "ต้มข่าทะเล", "ต้มข่าปลาสลิด", "ต้มกะทิสายบัวปลาทู", "ต้มกะทิใบเหลียงกุ้งสด", 
            "ต้มกะทิหน่อไม้กุ้ง", "ต้มจืดมะระยัดไส้", "ต้มจับฉ่าย", "ต้มเค็มปลาทู", "ต้มโคล้งปลากรอบ", 
            "แกงไตปลา", "แกงไตปลาปลาโอ", "แกงเหลืองปลากะพง", "แกงเหลืองกุ้งมะละกอ", 
            "แกงเหลืองปลากระบอก", "แกงคั่วกลิ้งหมู", "คั่วกลิ้งไก่", "คั่วกลิ้งเนื้อ", 
            "แกงพริกกระดูกหมู", "แกงพริกไก่บ้าน", "แกงกะทิหน่อไม้กุ้ง", "แกงกะทิสะตอหมู", 
            "แกงกะทิใบชะพลูปู", "แกงกะทิหอยแครงใบชะพลู", "แกงกะทิยอดมะพร้าวไก่", "แกงส้มปลากระบอกยอดมะพร้าว", 
            "หมูผัดกะปิ", "หมูผัดสะตอ", "กุ้งผัดสะตอ", "ใบเหลียงผัดไข่", "แกงอ่อมหมู", "แกงอ่อมไก่", 
            "แกงอ่อมเนื้อ", "แกงอ่อมปลาดุก", "แกงเห็ดรวม", "แกงหน่อไม้", "แกงเปรอะหน่อไม้", 
            "แกงผักหวานไข่มดแดง", "แกงขี้เหล็กหนังวัว", "แกงผักหวานใส่ปลาแห้ง", "ต้มแซ่บเอ็นแก้ว", 
            "ต้มแซ่บเครื่องในวัว", "ต้มแซ่บเนื้อ", "ต้มแซ่บไก่บ้าน", "ต้มไก่บ้านใบมะขามอ่อน", 
            "ต้มเปรอะหน่อไม้", "ต้มเครื่องในเนื้อ", "ซุปหน่อไม้", "อ่อมเครื่องในเนื้อ", "แกงป่าหมู", 
            "แกงป่าไก่", "แกงป่าเนื้อ", "แกงป่าปลาดุก", "แกงป่าปลาเห็ดโคน", "แกงเลียงกุ้งสด", 
            "แกงเลียงผักรวม", "แกงขี้เหล็กหมูย่าง", "แกงขี้เหล็กปลาย่าง", "แกงบอน", 
            "แกงหน่อไม้ดองไก่", "แกงหน่อไม้ดองปลาดุก", "แกงมะระไก่", "แกงฟักไก่", 
            "แกงจืดฟักกระดูกหมู", "แกงจืดผักกาดขาวหมูสับ", "แกงจืดหัวไชเท้ากระดูกหมู", 
            "แกงจืดวุ้นเส้นเต้าหู้หมูสับ", "แกงจืดไข่น้ำหมูสับ"
        ]);

        const bases = [
            "ข้าวกะเพรา", "ข้าวผัด", "ก๋วยเตี๋ยว", "ต้มยำ", "ข้าวหน้า", 
            "แกง", "ผัด", "ส้มตำ", "ต้ม", "ยำ", "ลาบ", "ราดหน้า", 
            "ผัดซีอิ๊ว", "ผัดพริกแกง", "ทอดกระเทียม", "ต้มจืด", "ผัดผัก", 
            "ข้าวต้ม", "โจ๊ก", "พล่า", "คั่วกลิ้ง", "ข้าวคลุก", "ผัดเปรี้ยวหวาน", 
            "แกงส้ม", "ผัดน้ำมันหอย"
        ];
        
        const meats = [
            "หมู", "ไก่", "กุ้ง", "หมึก", "ปลา", "ปู", "เนื้อ", "หมูกรอบ", 
            "สามชั้น", "ไข่ดาว", "ไข่เจียว", "รวมมิตร", "ทะเล", "หมูสับ", 
            "เนื้อสับ", "กุนเชียง", "แหนม", "เป็ด", "หอยลาย", "ทะเลเดือด"
        ];

        let baseIdx = 0;
        let meatIdx = 0;

        while (foodsSet.size < 325) {
            const foodName = `${bases[baseIdx]}${meats[meatIdx]}`;
            foodsSet.add(foodName);
            
            meatIdx = (meatIdx + 1) % meats.length;
            if (meatIdx === 0) {
                baseIdx = (baseIdx + 1) % bases.length;
            }
        }
        return Array.from(foodsSet);
    }

    const foodsList = generateFoods();

    // ----------------------------------------------------
    // DOM ELEMENTS
    // ----------------------------------------------------
    const soundToggle = document.getElementById('soundToggle');
    const soundIcon = document.getElementById('soundIcon');
    const topStatus = document.getElementById('topStatus');
    const spinner = document.getElementById('spinner');
    const actionBtn = document.getElementById('actionBtn');
    const emojiDisplay = document.getElementById('emojiDisplay');
    const mainText = document.getElementById('mainText');
    const subText = document.getElementById('subText');
    const statusMessage = document.getElementById('statusMessage');
    const nextActionContainer = document.getElementById('nextActionContainer');
    
    // Summary Card Elements
    const finalSummaryCard = document.getElementById('finalSummaryCard');
    const summaryFood = document.getElementById('summaryFood');
    const summaryDrink = document.getElementById('summaryDrink');
    const summaryAlcohol = document.getElementById('summaryAlcohol');
    const restartBtn = document.getElementById('restartBtn');

    // Food Category Filter Elements
    const foodFiltersContainer = document.getElementById('foodFilters');
    const filterButtons = document.querySelectorAll('#foodFilters .filter-btn');

    // ----------------------------------------------------
    // STATE VARIABLES
    // ----------------------------------------------------
    let isMuted = localStorage.getItem('appMuted') === 'true';
    let currentState = 'init_food'; // init_food, spinning_food, done_food, init_drink, spinning_drink, done_drink, init_alcohol, spinning_alcohol, done_all
    let isSpinning = false;
    let selectedCategory = null; // 'rice', 'noodles', 'soup', 'curry' or null

    // Results mapping
    const results = {
        food: null,
        drink: null,
        alcohol: null
    };

    // Filter function
    function getFilteredFoods(category) {
        if (category === 'rice') {
            return foodsList.filter(item => item.includes('ข้าว') || item.includes('มันไก่') || item.includes('ขาหมู') || item.includes('โจ๊ก'));
        }
        if (category === 'noodles') {
            return foodsList.filter(item => item.includes('ก๋วยเตี๋ยว') || item.includes('บะหมี่') || item.includes('มาม่า') || item.includes('เส้น') || item.includes('ผัดซีอิ๊ว') || item.includes('ราดหน้า') || item.includes('ผัดไทย') || item.includes('สุกี้'));
        }
        if (category === 'soup') {
            return foodsList.filter(item => item.includes('ต้ม') || item.includes('แกงจืด') || item.includes('จับฉ่าย') || item.includes('เล้ง') || item.includes('เกาเหลา') || item.includes('ซุป'));
        }
        if (category === 'curry') {
            return foodsList.filter(item => (item.includes('แกง') || item.includes('พะแนง') || item.includes('มัสมั่น')) && !item.includes('แกงจืด'));
        }
        return foodsList;
    }

    // Update initial speaker icon state
    soundIcon.textContent = isMuted ? '🔇' : '🔊';

    // ----------------------------------------------------
    // WEB AUDIO API - SOUND SYNTHESIS
    // ----------------------------------------------------
    let audioCtx = null;

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    function playBeep() {
        if (isMuted) return;
        initAudio();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, audioCtx.currentTime); // 600Hz tone
        
        // Soft envelope to prevent clicks
        gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
    }

    function playTick(freq = 900) {
        if (isMuted) return;
        initAudio();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        
        gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025); // Very short click

        osc.start();
        osc.stop(audioCtx.currentTime + 0.025);
    }

    function playDing() {
        if (isMuted) return;
        initAudio();
        
        const now = audioCtx.currentTime;

        // Two oscillators for a complex bell sound
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode1 = audioCtx.createGain();
        const gainNode2 = audioCtx.createGain();

        osc1.connect(gainNode1);
        osc2.connect(gainNode2);
        gainNode1.connect(audioCtx.destination);
        gainNode2.connect(audioCtx.destination);

        // Core frequencies
        osc1.frequency.setValueAtTime(1200, now);
        osc2.frequency.setValueAtTime(1500, now);

        gainNode1.gain.setValueAtTime(0.001, now);
        gainNode1.gain.exponentialRampToValueAtTime(0.15, now + 0.03);
        gainNode1.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

        gainNode2.gain.setValueAtTime(0.001, now);
        gainNode2.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
        gainNode2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc1.start();
        osc2.start();
        
        osc1.stop(now + 0.7);
        osc2.stop(now + 0.7);
    }

    // Mute/Unmute Event
    soundToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        isMuted = !isMuted;
        localStorage.setItem('appMuted', isMuted);
        soundIcon.textContent = isMuted ? '🔇' : '🔊';
        
        // Brief beep on unmute to verify sound
        if (!isMuted) {
            playBeep();
        }
    });

    // Filter Buttons Event Listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isSpinning || !currentState.includes('food')) return;

            const category = btn.getAttribute('data-category');
            
            if (btn.classList.contains('active')) {
                btn.classList.remove('active');
                selectedCategory = null;
            } else {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedCategory = category;
            }

            playBeep();
        });
    });

    // ----------------------------------------------------
    // EMOJI MAPPING LOGIC
    // ----------------------------------------------------
    function getFoodEmoji(name) {
        if (name.includes("หมูกรอบ") || name.includes("หมูสามชั้น") || name.includes("หมู") || name.includes("ขาหมู") || name.includes("คากิ")) {
            return "🐷";
        }
        if (name.includes("ไก่")) {
            return "🍗";
        }
        if (name.includes("เนื้อ")) {
            return "🥩";
        }
        if (name.includes("กุ้ง")) {
            return "🦐";
        }
        if (name.includes("หมึก") || name.includes("ปลาหมึก")) {
            return "🦑";
        }
        if (name.includes("ปลา")) {
            return "🐟";
        }
        if (name.includes("ปู")) {
            return "🦀";
        }
        if (name.includes("ทะเล")) {
            return "🦐";
        }
        if (name.includes("ไข่")) {
            return "🍳";
        }
        if (name.includes("ก๋วยเตี๋ยว") || name.includes("บะหมี่") || name.includes("มาม่า") || name.includes("ผัดซีอิ๊ว") || name.includes("ราดหน้า")) {
            return "🍜";
        }
        if (name.includes("ต้ม") || name.includes("แกงจืด") || name.includes("แกง") || name.includes("ต้มยำ") || name.includes("ต้มแซ่บ") || name.includes("เล้ง") || name.includes("โป๊ะแตก")) {
            return "🍲";
        }
        if (name.includes("ข้าวผัด")) {
            return "🍛";
        }
        if (name.includes("ผัก") || name.includes("คะน้า") || name.includes("ผักบุ้ง")) {
            return "🥬";
        }
        return "🍽️";
    }

    function getDrinkEmoji(name) {
        if (alcoholList.includes(name)) {
            if (name.includes("เบียร์")) return "🍺";
            return "🥃";
        }
        if (name.includes("น้ำเปล่า") || name.includes("น้ำแร่")) {
            return "💧";
        }
        if (name.includes("น้ำแข็ง")) {
            return "🧊";
        }
        if (name.includes("น้ำอัดลม") || name.includes("โค้ก") || name.includes("เป๊ปซี่") || name.includes("สไปรท์") || name.includes("โซดา")) {
            return "🥤";
        }
        if (name.includes("ชาไทย") || name.includes("ชาเขียว") || name.includes("มัทฉะ") || name.includes("ชานม")) {
            return "🧋";
        }
        if (name.includes("กาแฟ") || name.includes("อเมริกาโน") || name.includes("ลาเต้") || name.includes("คาปูชิโน") || name.includes("ม็อคค่า") || name.includes("เอสเปรสโซ")) {
            return "☕";
        }
        if (name.includes("นม") || name.includes("โกโก้") || name.includes("โอวัลติน") || name.includes("ไมโล") || name.includes("ช็อกโกแลต")) {
            return "🥛";
        }
        if (name.includes("น้ำส้ม") || name.includes("น้ำผลไม้") || name.includes("น้ำเสาวรส") || name.includes("น้ำมะตูม") || name.includes("น้ำกระเจี๊ยบ")) {
            return "🧃";
        }
        if (name.includes("ปั่น") || name.includes("สมูทตี้")) {
            return "🍹";
        }
        return "🥤";
    }

    // ----------------------------------------------------
    // RANDOMIZER SYSTEM & STATE MACHINE
    // ----------------------------------------------------
    function getListForState(state) {
        if (state.includes('food')) return foodsList;
        if (state.includes('drink')) return drinksList;
        return alcoholList;
    }

    function getEmojiForState(name, state) {
        if (state.includes('food')) return getFoodEmoji(name);
        return getDrinkEmoji(name);
    }

    function triggerVibrate() {
        if ('vibrate' in navigator) {
            navigator.vibrate(80); // Short 80ms haptic feedback
        }
    }

    function runSpinCycle(targetItem, list, emojiFn, callback) {
        isSpinning = true;
        actionBtn.classList.add('disabled');
        spinner.classList.add('spinning');

        const startTime = Date.now();
        const duration = 4000; // 4.0 seconds total

        function spinLoop() {
            const elapsed = Date.now() - startTime;

            if (elapsed >= duration) {
                // Done! Halt exactly at the selected element
                spinner.classList.remove('spinning');
                
                // Show final result
                const finalEmoji = emojiFn(targetItem);
                emojiDisplay.textContent = finalEmoji;
                emojiDisplay.classList.add('bounce');
                mainText.textContent = targetItem;
                
                playDing();
                triggerVibrate();
                isSpinning = false;
                
                callback();
                return;
            }

            // Select a random item for the shuffling animation
            const randomIndex = Math.floor(Math.random() * list.length);
            const randomItem = list[randomIndex];
            emojiDisplay.textContent = emojiFn(randomItem);
            mainText.textContent = randomItem;

            // Calculate deceleration speed based on current elapsed time
            let nextDelay = 75; // Stage 1 (0 to 1500ms): fast rate
            
            if (elapsed > 1500 && elapsed <= 2700) {
                // Stage 2 (1500ms to 2700ms): interpolate linearly from 75ms to 200ms
                const progress = (elapsed - 1500) / 1200;
                nextDelay = 75 + progress * (200 - 75);
                playTick(800); // slightly lower frequency
            } else if (elapsed > 2700 && elapsed <= 3500) {
                // Stage 3 (2700ms to 3500ms): interpolate linearly from 200ms to 420ms
                const progress = (elapsed - 2700) / 800;
                nextDelay = 200 + progress * (420 - 200);
                playTick(700);
            } else if (elapsed > 3500) {
                // Stage 4 (3500ms to 4000ms): interpolate linearly from 420ms to 750ms
                const progress = (elapsed - 3500) / 500;
                nextDelay = 420 + progress * (750 - 420);
                playTick(600);
            } else {
                playTick(900); // Stage 1 high-pitch tick
            }

            // Recursive timeout
            setTimeout(spinLoop, nextDelay);
        }

        // Remove bounce class so it pops at the very end
        emojiDisplay.classList.remove('bounce');
        spinLoop();
    }

    // Handle Circular Button Click
    actionBtn.addEventListener('click', () => {
        if (isSpinning) return;

        if (currentState === 'init_food') {
            initAudio();
            playBeep();
            
            // Choose final item in advance
            const list = selectedCategory ? getFilteredFoods(selectedCategory) : getListForState(currentState);
            const finalItem = list[Math.floor(Math.random() * list.length)];
            results.food = finalItem;

            currentState = 'spinning_food';
            subText.textContent = "ระบบกำลังเลือกให้...";
            statusMessage.textContent = "กำลังค้นหาเมนูที่ถูกใจ...";

            runSpinCycle(finalItem, list, getFoodEmoji, () => {
                currentState = 'done_food';
                subText.textContent = "มื้อนี้กินอันนี้แหละ";
                statusMessage.textContent = "เลือกเรียบร้อย!";
                
                // Hide Category Filter Buttons
                foodFiltersContainer.classList.add('hidden');
                
                // Show Top Status Bar (Food Only)
                topStatus.innerHTML = `<span>อาหาร:</span> ${results.food}`;
                topStatus.classList.add('visible');

                // Render Next Step Button
                renderNextButton("เครื่องดื่มเอาอะไรคะ?", 'init_drink');
            });
        } 
        else if (currentState === 'init_drink') {
            playBeep();
            
            const list = getListForState(currentState);
            const finalItem = list[Math.floor(Math.random() * list.length)];
            results.drink = finalItem;

            currentState = 'spinning_drink';
            subText.textContent = "ระบบกำลังเลือกให้...";
            statusMessage.textContent = "กำลังจับคู่เครื่องดื่ม...";
            nextActionContainer.innerHTML = ''; // Hide button

            runSpinCycle(finalItem, list, getDrinkEmoji, () => {
                currentState = 'done_drink';
                subText.textContent = "เครื่องดื่มได้แล้ว";
                statusMessage.textContent = "จับคู่สำเร็จ!";

                // Update Top Status Bar
                topStatus.innerHTML = `<span>อาหาร:</span> ${results.food}<br><span>เครื่องดื่ม:</span> ${results.drink}`;

                // Render Next Step Button
                renderNextButton("กินเหล้าอะไรอะพี่?", 'init_alcohol');
            });
        }
        else if (currentState === 'init_alcohol') {
            playBeep();

            const list = getListForState(currentState);
            const finalItem = list[Math.floor(Math.random() * list.length)];
            results.alcohol = finalItem;

            currentState = 'spinning_alcohol';
            subText.textContent = "ระบบกำลังเลือกให้...";
            statusMessage.textContent = "กำลังคัดสรรเครื่องดื่มสังสรรค์...";
            nextActionContainer.innerHTML = ''; // Hide button

            runSpinCycle(finalItem, list, getDrinkEmoji, () => {
                currentState = 'done_all';
                subText.textContent = "ดื่มอย่างรับผิดชอบ และไม่ขับรถหลังดื่ม";
                statusMessage.textContent = "สุ่มเสร็จสิ้น!";

                // Update Top Status Bar
                topStatus.innerHTML = `<span>อาหาร:</span> ${results.food}<br><span>เครื่องดื่ม:</span> ${results.drink}<br><span>สังสรรค์:</span> ${results.alcohol}`;

                // Populate and Reveal Final Summary Card
                summaryFood.querySelector('.val').textContent = results.food;
                summaryFood.querySelector('.emoji').textContent = getFoodEmoji(results.food);
                
                summaryDrink.querySelector('.val').textContent = results.drink;
                summaryDrink.querySelector('.emoji').textContent = getDrinkEmoji(results.drink);
                
                summaryAlcohol.querySelector('.val').textContent = results.alcohol;
                summaryAlcohol.querySelector('.emoji').textContent = getDrinkEmoji(results.alcohol);

                finalSummaryCard.classList.add('visible');
            });
        }
    });

    // Helper to render Next Step Action Button below Status Message
    function renderNextButton(label, nextState) {
        nextActionContainer.innerHTML = '';
        const btn = document.createElement('button');
        btn.className = 'next-btn';
        btn.textContent = label;
        
        btn.addEventListener('click', () => {
            playBeep();
            currentState = nextState;

            // Transition UI elements to preparing state for the next spin
            if (nextState === 'init_drink') {
                emojiDisplay.textContent = "🧋";
                mainText.textContent = "เอาเครื่องดื่มอะไรดี?";
                subText.textContent = "กดปุ่มเพื่อเริ่มสุ่มเครื่องดื่ม";
                statusMessage.textContent = "ขั้นตอนถัดไป: สุ่มเครื่องดื่ม";
            } else if (nextState === 'init_alcohol') {
                emojiDisplay.textContent = "🍺";
                mainText.textContent = "กินเหล้าอะไรอะพี่?";
                subText.textContent = "กดปุ่มเพื่อเริ่มสุ่มเครื่องดื่มสังสรรค์";
                statusMessage.textContent = "ขั้นตอนสุดท้าย: สายปาร์ตี้";
            }

            actionBtn.classList.remove('disabled');
            nextActionContainer.innerHTML = ''; // Remove button
        });

        nextActionContainer.appendChild(btn);
    }

    // Handle Restart Button Click
    restartBtn.addEventListener('click', () => {
        playBeep();
        
        // Reset state variables
        currentState = 'init_food';
        isSpinning = false;
        results.food = null;
        results.drink = null;
        results.alcohol = null;
        selectedCategory = null;

        // Reset UI elements
        topStatus.classList.remove('visible');
        topStatus.innerHTML = '';
        
        finalSummaryCard.classList.remove('visible');
        
        foodFiltersContainer.classList.remove('hidden');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        emojiDisplay.textContent = "🍽️";
        mainText.textContent = "กินไรดี?";
        subText.textContent = "กดตรงนี้ เดี๋ยวเลือกให้";
        statusMessage.textContent = "คิดไม่ออก กดเลย";
        
        actionBtn.classList.remove('disabled');
        nextActionContainer.innerHTML = '';
    });
});
