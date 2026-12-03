/* =========================================================================
   TUTORIAL MODULE
   Настройка показа, последовательность подсказок и безопасный перезапуск.
   ========================================================================= */
const TUTORIAL_SETTINGS_KEY = 'bloodborne_tutorial_settings_v1';
const TUTORIAL_STEPS = [
  'Свайп по пустой части — камера; DODGE — backstep/quickstep/roll',
  'БЕГ — видимая кнопка или Shift; сильный стик тоже включает бег',
  'Заряжайте атаку для ×3 урона!'
];
const TUTORIAL_STEP_DELAYS = [2500, 5500, 8500];
let tutorialEnabled = true;

function readTutorialPreference(){
  try{
    const raw = localStorage.getItem(TUTORIAL_SETTINGS_KEY);
    if(!raw) return true;
    const saved = JSON.parse(raw);
    return saved.showOnStart !== false;
  }catch(e){ return true; }
}

function persistTutorialPreference(){
  try{ localStorage.setItem(TUTORIAL_SETTINGS_KEY, JSON.stringify({showOnStart:tutorialEnabled})); }
  catch(e){ console.warn('[BB] Не удалось сохранить настройку туториала:', e); }
}

function isTutorialEnabled(){ return tutorialEnabled; }

function setTutorialEnabled(enabled){
  tutorialEnabled = !!enabled;
  persistTutorialPreference();
  if(!tutorialEnabled) stopTutorialSequence();
}

function stopTutorialSequence(){
  if(typeof worldTutorialTimers !== 'undefined' && worldTutorialTimers){
    worldTutorialTimers.forEach(clearTimeout);
    worldTutorialTimers.length = 0;
  }
  const el = $('tutorial');
  if(el){ clearTimeout(el._t); el.classList.remove('show'); }
}

function startTutorialSequence(){
  stopTutorialSequence();
  if(!tutorialEnabled) return;
  worldTutorialTimers = TUTORIAL_STEP_DELAYS.map((delay, index) => setTimeout(()=>{
    if(tutorialEnabled) showTutorial(TUTORIAL_STEPS[index]);
  }, delay));
}

function skipTutorial(){ stopTutorialSequence(); }

function initTutorialModule(){
  tutorialEnabled = readTutorialPreference();
  const skipButton = $('tutorialSkip');
  if(skipButton) skipButton.addEventListener('click', skipTutorial);
}

initTutorialModule();
