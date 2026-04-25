const fileInput = document.getElementById("videoInput");
const selectedFileLabel = document.getElementById("selectedFileLabel");
const launchButton = document.getElementById("launchButton");
const simulateButton = document.getElementById("simulateButton");
const globalStatus = document.getElementById("globalStatus");
const streamState = document.getElementById("streamState");
const videoName = document.getElementById("videoName");
const frameState = document.getElementById("frameState");
const metricFrame = document.getElementById("metricFrame");
const metricRisk = document.getElementById("metricRisk");
const metricPhase = document.getElementById("metricPhase");
const resultCard = document.getElementById("resultCard");
const resultLevel = resultCard.querySelector(".result-level");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const eventTimeline = document.getElementById("eventTimeline");

const steps = [
  {
    frame: "0128",
    risk: "normal",
    phase: "warming-up",
    global: "板端加载模型",
    stream: "准备分析",
    title: "任务已下发",
    text: "开发板完成视频读取与模型初始化，等待进入连续分析阶段。",
    level: "初始化",
  },
  {
    frame: "0247",
    risk: "suspicious",
    phase: "active",
    global: "板端正在分析",
    stream: "发现可疑区域",
    title: "前端已生成候选",
    text: "检测器、跟踪器与风险判别器已经锁定一组重点区域，事件包开始累积。",
    level: "前端关注",
  },
  {
    frame: "0319",
    risk: "danger",
    phase: "clip-export",
    global: "事件包准备中",
    stream: "导出 clip 与逐帧区域",
    title: "事件包已生成",
    text: "系统输出事件视频、frame regions 与逐帧标注，准备发送至中转服务器与后端复核模块。",
    level: "待复核",
  },
  {
    frame: "0426",
    risk: "danger",
    phase: "reviewed",
    global: "后端结果返回",
    stream: "复核完成",
    title: "后端判定：高风险异常",
    text: "后端已返回复核结论。网页将显示风险级别、时间片段与事件说明，并可继续展示处理过程。",
    level: "高风险",
  },
];

let activeTimer = null;

function setSelectedFileName(name) {
  selectedFileLabel.textContent = name || "未选择视频文件";
  videoName.textContent = name || "尚未加载视频";
}

function appendTimelineItem(title, text, active = false) {
  const item = document.createElement("div");
  item.className = `timeline-item${active ? " active" : ""}`;
  const count = eventTimeline.children.length + 1;
  item.innerHTML = `
    <span class="timeline-badge">${count}</span>
    <div>
      <strong>${title}</strong>
      <p>${text}</p>
    </div>
  `;
  eventTimeline.appendChild(item);
}

function renderStep(step) {
  globalStatus.textContent = step.global;
  streamState.textContent = step.stream;
  frameState.textContent = `Frame ${step.frame} / Risk ${step.risk}`;
  metricFrame.textContent = step.frame;
  metricRisk.textContent = step.risk;
  metricPhase.textContent = step.phase;
  resultLevel.textContent = step.level;
  resultTitle.textContent = step.title;
  resultText.textContent = step.text;
  appendTimelineItem(step.title, step.text, true);
}

function startDemo() {
  if (activeTimer) {
    clearInterval(activeTimer);
    activeTimer = null;
  }

  eventTimeline.innerHTML = "";
  appendTimelineItem("视频待上传", "网页等待用户选择视频并提交至板端任务队列。", true);

  let index = 0;
  renderStep(steps[index]);
  activeTimer = setInterval(() => {
    index += 1;
    if (index >= steps.length) {
      clearInterval(activeTimer);
      activeTimer = null;
      return;
    }
    renderStep(steps[index]);
  }, 2200);
}

fileInput?.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  setSelectedFileName(file ? file.name : "");
});

launchButton?.addEventListener("click", startDemo);
simulateButton?.addEventListener("click", startDemo);
