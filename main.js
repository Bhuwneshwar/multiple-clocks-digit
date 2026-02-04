

const clocks = document.querySelectorAll(".clock")

let hourStick;
let minuteStick;

clocks.forEach((clock, i) => {
  clock.id = `id${i}`
  clock.innerHTML = `
          <div class="hand hour" id="hour"></div>
  <div class="hand minute" id="minute"></div>
  <div class="center"></div>
  `
  clock.addEventListener("click", () => {
    
    clock.classList.toggle("selected")
    hourStick = clock.querySelector(".hour")
    minuteStick = clock.querySelector(".minute")
    
    hourStick.style.transform = `rotate(${first.value}deg)`;
    minuteStick.style.transform = `rotate(${second.value}deg)`;
    
  })
})

const first = document.getElementById("first")
const second = document.getElementById("second")


first.addEventListener("input", (e) => {
  //console.log(e.target.value)
  // console.log(hourStick)
  if (!hourStick) return alert("select any clock")
  
  
  hourStick.style = `transform: rotate(${e.target.value}deg);`
  
})

second.addEventListener("input", (e) => {
  //console.log(e.target.value)
  if (!minuteStick) return alert("select any clock")
  
  minuteStick.style = `transform: rotate(${e.target.value}deg);`
})

const getAngle = (stick) => {
  
  const transform = stick.style.transform;
  return parseFloat(transform.match(/rotate\(([-\d.]+)deg\)/)?.[1] || 0);
}

let recordArr = []
const record = () => {
  recordArr = [];
  const selected = document.querySelectorAll(".clocks .selected")
  selected.forEach((el) => {
    hourStick = el.querySelector(".hour")
    minuteStick = el.querySelector(".minute")
    
    
    
    
    recordArr.push({
      [el.id]: {
        "hourStick": getAngle(hourStick),
        "minuteStick": getAngle(minuteStick)
        
      }
    })
    
  })
  console.clear()
  console.log(JSON.stringify(recordArr, null, 2))
  
  
  
}



const mleft = () => {
  
  
}

const prevState = {}

const mright = () => {
  const selected = document.querySelectorAll(".clocks .selected")
  selected.forEach((el) => {
    hourStick = el.querySelector(".hour")
    minuteStick = el.querySelector(".minute")
    
    const number = el.id.match(/\d+/)[0];
    
    const rtEl = document.getElementById("id" + ((+number) + 1))
    if (rtEl.classList.contains("selected")) {
      
      if (prevState.hr || prevState.mt) {
        const tempHr = prevState.hr;
        const tempMt = prevState.mt;
        
        prevState.hr = rtEl.querySelector(".hour").style.transform;
        prevState.mt = rtEl.querySelector(".minute").style.transform;
        
        rtEl.querySelector(".hour").style.transform = tempHr;
        rtEl.querySelector(".minute").style.transform = tempMt;
        
        
      } else {
        prevState.hr = rtEl.querySelector(".hour").style.transform;
        prevState.mt = rtEl.querySelector(".minute").style.transform;
        el.classList.remove("selected");
        
        rtEl.querySelector(".hour").style.transform = hourStick.style.transform;
        rtEl.querySelector(".minute").style.transform = minuteStick.style.transform;
        
      }
      
    } else {
      rtEl.classList.add("selected");
      
      if (prevState.hr || prevState.mt) {
        rtEl.querySelector(".hour").style.transform = prevState.hr;
        rtEl.querySelector(".minute").style.transform = prevState.mt;
        
        prevState.hr = null;
        prevState.mt = null;
      } else {
        el.classList.remove("selected");
        
        rtEl.querySelector(".hour").style.transform = hourStick.style.transform;
        rtEl.querySelector(".minute").style.transform = minuteStick.style.transform;
        
      }
      
    }
    
  })
  
}

const time = new Date().toLocaleTimeString('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
}).replace(':', '');



console.log(time); // e.g. "1435"

setInterval(() => {
  
  
  
  const time = new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).replace(':', '');
  
  
  
  renderTime(time)
  randonRotation()
}, 10000)

let activeClocks = [];
const renderTime = (time) => {
  activeClocks = [];
  const oneDigit = time[0];
  for (let obj of refs[0][oneDigit]) {
    const id = Object.keys(obj)[0];
    activeClocks.push(id)
    const clock = document.getElementById(id);
    clock.querySelector(".hour").style.transform = `rotate(${obj[id].hourStick}deg)`;
    clock.querySelector(".minute").style.transform = `rotate(${obj[id].minuteStick}deg)`;
    
  }
  
  const secondDigit = time[1];
  for (let obj of refs[1][secondDigit]) {
    const id = Object.keys(obj)[0];
    activeClocks.push(id)
    
    const clock = document.getElementById(id);
    clock.querySelector(".hour").style.transform = `rotate(${obj[id].hourStick}deg)`;
    clock.querySelector(".minute").style.transform = `rotate(${obj[id].minuteStick}deg)`;
    
  }
  
  
  const thirdDigit = time[2];
  for (let obj of refs[2][thirdDigit]) {
    const id = Object.keys(obj)[0];
    activeClocks.push(id)
    
    const clock = document.getElementById(id);
    clock.querySelector(".hour").style.transform = `rotate(${obj[id].hourStick}deg)`;
    clock.querySelector(".minute").style.transform = `rotate(${obj[id].minuteStick}deg)`;
    
  }
  
  
  const fourthDigit = time[3];
  for (let obj of refs[3][fourthDigit]) {
    const id = Object.keys(obj)[0];
    activeClocks.push(id)
    
    const clock = document.getElementById(id);
    clock.querySelector(".hour").style.transform = `rotate(${obj[id].hourStick}deg)`;
    clock.querySelector(".minute").style.transform = `rotate(${obj[id].minuteStick}deg)`;
    
  }
  
  
  
}

//renderTime(time);
const random360 = () => Math.floor(Math.random() * 361);

const randonRotation = () => {
  clocks.forEach((clock, i) => {
    if (!activeClocks.includes(clock.id)) {
      
      const hourStick = clock.querySelector(".hour")
      const minuteStick = clock.querySelector(".minute")
      
      hourStick.style.transform = `rotate(${random360()}deg)`;
      minuteStick.style.transform = `rotate(${random360()}deg)`;
    }
    
    
  })
}
setTimeout(()=>renderTime(time), 1000)

randonRotation()













const refs =
    
    [
    {
        "0": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id22": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id39": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id40": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id41": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id42": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id58": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id59": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id60": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id61": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id77": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id78": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id79": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id96": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id97": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id98": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id115": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id116": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id117": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id118": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id134": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id135": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id136": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id137": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "1": [
        {
            "id21": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id22": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id40": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id41": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id42": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id60": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id61": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id79": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id98": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id117": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id118": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id136": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id137": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "2": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id22": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id39": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id40": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id41": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id42": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id60": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id61": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id77": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id78": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id79": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id96": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id97": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id98": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id99": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id115": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id116": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id117": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id118": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id134": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id135": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id136": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id137": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "3": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id22": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id23": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id39": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id40": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id41": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id42": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id58": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id59": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id60": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id61": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id77": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id78": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id79": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id98": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id115": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id116": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id117": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id118": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id134": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id135": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id136": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id137": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "4": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id22": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id39": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id40": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id41": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id42": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id58": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id59": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id60": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id61": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id77": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id78": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id79": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id96": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id97": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id98": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id117": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id118": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id136": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id137": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "5": [
        {
            "id20": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id21": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id22": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id39": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id40": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id41": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id42": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id58": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id59": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id60": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id61": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id77": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id78": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id79": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id98": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id115": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id116": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id117": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id118": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id134": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id135": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id136": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id137": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "6": [
        {
            "id20": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id21": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id22": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id39": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id40": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id41": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id42": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id58": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id59": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id60": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id61": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id77": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id78": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id79": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id96": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id97": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id98": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id115": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id116": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id117": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id118": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id134": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id135": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id136": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id137": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "7": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id22": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id23": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id39": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id40": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id41": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id42": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id60": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id61": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id79": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id98": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id99": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id117": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id118": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id136": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id137": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "8": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id22": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id23": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id39": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id40": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id41": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id42": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id58": {
                "hourStick": 90,
                "minuteStick": 220
            }
        },
        {
            "id59": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id60": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id61": {
                "hourStick": 320,
                "minuteStick": 90
            }
        },
        {
            "id77": {
                "hourStick": 270,
                "minuteStick": 150
            }
        },
        {
            "id78": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id79": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id80": {
                "hourStick": 270,
                "minuteStick": 40
            }
        },
        {
            "id96": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id97": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id98": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id115": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id116": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id117": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id118": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id134": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id135": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id136": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id137": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "9": [
        {
            "id20": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id21": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id22": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id23": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id39": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id40": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id41": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id42": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id58": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id59": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id60": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id61": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id77": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id78": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id79": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id80": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id96": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id97": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id98": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id99": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id115": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id116": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id117": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id118": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id134": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id135": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id136": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id137": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }]
    },
    {
        "0": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id26": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id43": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id44": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id45": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id46": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id62": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id63": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id64": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id65": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id81": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id82": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id83": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id100": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id101": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id102": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id119": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id120": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id121": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id122": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id138": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id139": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id140": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id141": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "1": [
        {
            "id25": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id26": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id44": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id45": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id46": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id64": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id65": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id83": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id102": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id121": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id122": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id140": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id141": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "2": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id26": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id43": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id44": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id45": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id46": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id64": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id65": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id81": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id82": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id83": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id100": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id101": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id102": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id103": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id119": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id120": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id121": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id122": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id138": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id139": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id140": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id141": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "3": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id26": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id27": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id43": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id44": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id45": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id46": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id62": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id63": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id64": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id65": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id81": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id82": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id83": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id102": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id119": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id120": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id121": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id122": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id138": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id139": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id140": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id141": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "4": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id26": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id43": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id44": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id45": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id46": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id62": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id63": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id64": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id65": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id81": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id82": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id83": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id100": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id101": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id102": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id121": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id122": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id140": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id141": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "5": [
        {
            "id24": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id25": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id26": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id43": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id44": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id45": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id46": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id62": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id63": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id64": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id65": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id81": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id82": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id83": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id102": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id119": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id120": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id121": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id122": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id138": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id139": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id140": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id141": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "6": [
        {
            "id24": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id25": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id26": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id43": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id44": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id45": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id46": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id62": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id63": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id64": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id65": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id81": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id82": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id83": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id100": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id101": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id102": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id119": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id120": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id121": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id122": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id138": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id139": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id140": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id141": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "7": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id26": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id27": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id43": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id44": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id45": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id46": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id64": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id65": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id83": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id102": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id103": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id121": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id122": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id140": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id141": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "8": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id26": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id27": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id43": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id44": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id45": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id46": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id62": {
                "hourStick": 90,
                "minuteStick": 220
            }
        },
        {
            "id63": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id64": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id65": {
                "hourStick": 320,
                "minuteStick": 90
            }
        },
        {
            "id81": {
                "hourStick": 270,
                "minuteStick": 150
            }
        },
        {
            "id82": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id83": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id84": {
                "hourStick": 270,
                "minuteStick": 40
            }
        },
        {
            "id100": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id101": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id102": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id119": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id120": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id121": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id122": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id138": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id139": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id140": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id141": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "9": [
        {
            "id24": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id25": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id26": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id27": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id43": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id44": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id45": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id46": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id62": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id63": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id64": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id65": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id81": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id82": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id83": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id84": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id100": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id101": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id102": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id103": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id119": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id120": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id121": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id122": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id138": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id139": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id140": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id141": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }]
    },
    {
        "0": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id31": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id48": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id49": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id50": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id51": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id67": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id68": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id69": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id70": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id86": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id87": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id88": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id105": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id106": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id107": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id124": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id125": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id126": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id127": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id143": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id144": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id145": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id146": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "1": [
        {
            "id30": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id31": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id49": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id50": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id51": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id69": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id70": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id88": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id107": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id126": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id127": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id145": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id146": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "2": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id31": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id48": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id49": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id50": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id51": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id69": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id70": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id86": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id87": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id88": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id105": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id106": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id107": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id108": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id124": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id125": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id126": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id127": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id143": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id144": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id145": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id146": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "3": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id31": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id32": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id48": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id49": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id50": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id51": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id67": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id68": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id69": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id70": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id86": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id87": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id88": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id107": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id124": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id125": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id126": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id127": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id143": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id144": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id145": {
                "hourStick": 360,
                "minuteStick": 180
            }
        },
        {
            "id146": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "4": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id31": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id48": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id49": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id50": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id51": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id67": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id68": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id69": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id70": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id86": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id87": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id88": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id105": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id106": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id107": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id126": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id127": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id145": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id146": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "5": [
        {
            "id29": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id30": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id31": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id48": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id49": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id50": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id51": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id67": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id68": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id69": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id70": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id86": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id87": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id88": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id107": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id124": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id125": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id126": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id127": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id143": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id144": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id145": {
                "hourStick": 360,
                "minuteStick": 180
            }
        },
        {
            "id146": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "6": [
        {
            "id29": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id30": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id31": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id48": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id49": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id50": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id51": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id67": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id68": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id69": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id70": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id86": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id87": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id88": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id105": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id106": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id107": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id124": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id125": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id126": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id127": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id143": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id144": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id145": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id146": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "7": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id31": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id32": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id48": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id49": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id50": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id51": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id69": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id70": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id88": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id107": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id108": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id126": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id127": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id145": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id146": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "8": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id31": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id32": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id48": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id49": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id50": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id51": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id67": {
                "hourStick": 90,
                "minuteStick": 220
            }
        },
        {
            "id68": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id69": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id70": {
                "hourStick": 320,
                "minuteStick": 90
            }
        },
        {
            "id86": {
                "hourStick": 270,
                "minuteStick": 150
            }
        },
        {
            "id87": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id88": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id89": {
                "hourStick": 270,
                "minuteStick": 40
            }
        },
        {
            "id105": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id106": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id107": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id124": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id125": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id126": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id127": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id143": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id144": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id145": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id146": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "9": [
        {
            "id29": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id30": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id31": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id32": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id48": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id49": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id50": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id51": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id67": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id68": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id69": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id70": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id86": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id87": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id88": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id89": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id105": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id106": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id107": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id108": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id124": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id125": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id126": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id127": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id143": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id144": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id145": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id146": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }]
    },
    {
        "0": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id35": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id52": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id53": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id54": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id55": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id71": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id72": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id73": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id74": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id90": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id91": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id92": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id109": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id110": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id111": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id128": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id129": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id130": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id131": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id147": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id148": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id149": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id150": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "1": [
        {
            "id34": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id35": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id53": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id54": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id55": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id73": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id74": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id92": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id111": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id130": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id131": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id149": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id150": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "2": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id35": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id52": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id53": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id54": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id55": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id73": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id74": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id90": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id91": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id92": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id109": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id110": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id111": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id112": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id128": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id129": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id130": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id131": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id147": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id148": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id149": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id150": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "3": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id35": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id36": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id52": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id53": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id54": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id55": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id71": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id72": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id73": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id74": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id90": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id91": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id92": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id111": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id128": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id129": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id130": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id131": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id147": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id148": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id149": {
                "hourStick": 360,
                "minuteStick": 180
            }
        },
        {
            "id150": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "4": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id35": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id52": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id53": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id54": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id55": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id71": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id72": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id73": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id74": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id90": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id91": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id92": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id109": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id110": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id111": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id130": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id131": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id149": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id150": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "5": [
        {
            "id33": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id34": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id35": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id52": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id53": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id54": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id55": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id71": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id72": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id73": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id74": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id90": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id91": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id92": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id111": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id128": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id129": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id130": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id131": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id147": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id148": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id149": {
                "hourStick": 360,
                "minuteStick": 180
            }
        },
        {
            "id150": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "6": [
        {
            "id33": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id34": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id35": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id52": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id53": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id54": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id55": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id71": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id72": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id73": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id74": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id90": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id91": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id92": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id109": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id110": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id111": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id128": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id129": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id130": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id131": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id147": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id148": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id149": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id150": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }],
        "7": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id35": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id36": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id52": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id53": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id54": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id55": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id73": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id74": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id92": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id111": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id112": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id130": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id131": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id149": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id150": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "8": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id35": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id36": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id52": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id53": {
                "hourStick": 180,
                "minuteStick": 270
            }
        },
        {
            "id54": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id55": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id71": {
                "hourStick": 90,
                "minuteStick": 220
            }
        },
        {
            "id72": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id73": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id74": {
                "hourStick": 320,
                "minuteStick": 90
            }
        },
        {
            "id90": {
                "hourStick": 270,
                "minuteStick": 150
            }
        },
        {
            "id91": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id92": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id93": {
                "hourStick": 270,
                "minuteStick": 40
            }
        },
        {
            "id109": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id110": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id111": {
                "hourStick": 90,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id128": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id129": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id130": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id131": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id147": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id148": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id149": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id150": {
                "hourStick": 90,
                "minuteStick": 0
            }
        }],
        "9": [
        {
            "id33": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id34": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id35": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id36": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id52": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id53": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id54": {
                "hourStick": 270,
                "minuteStick": 0
            }
        },
        {
            "id55": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id71": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id72": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id73": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id74": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id90": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id91": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id92": {
                "hourStick": 0,
                "minuteStick": 90
            }
        },
        {
            "id93": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id109": {
                "hourStick": 180,
                "minuteStick": 90
            }
        },
        {
            "id110": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id111": {
                "hourStick": 0,
                "minuteStick": 270
            }
        },
        {
            "id112": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id128": {
                "hourStick": 270,
                "minuteStick": 180
            }
        },
        {
            "id129": {
                "hourStick": 180,
                "minuteStick": 0
            }
        },
        {
            "id130": {
                "hourStick": 90,
                "minuteStick": 0
            }
        },
        {
            "id131": {
                "hourStick": 270,
                "minuteStick": 90
            }
        },
        {
            "id147": {
                "hourStick": 90,
                "minuteStick": 180
            }
        },
        {
            "id148": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id149": {
                "hourStick": 0,
                "minuteStick": 180
            }
        },
        {
            "id150": {
                "hourStick": 0,
                "minuteStick": 90
            }
        }]
    }]