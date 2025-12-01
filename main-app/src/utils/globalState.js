// AIGC START
import { initGlobalState } from 'qiankun';

// 全局状态初始值
const initialState = {
  locale: localStorage.getItem('i18nextLng') || 'zh', // 语言设置
};

let actions = null;

/**
 * 初始化全局状态
 * 用于主应用和子应用之间的状态共享
 */
export function initGlobalStateManager() {
  if (!actions) {
    actions = initGlobalState(initialState);

    // 主应用监听状态变化
    actions.onGlobalStateChange((state, prev) => {
      console.log('[主应用] 全局状态变化:', state, prev);
      // 当语言变化时，同步更新 localStorage
      if (state.locale && state.locale !== prev.locale) {
        localStorage.setItem('i18nextLng', state.locale);
      }
    });
  }
  return actions;
}

/**
 * 获取 actions 实例
 */
export function getGlobalActions() {
  return actions;
}

/**
 * 设置全局状态
 */
export function setGlobalState(state) {
  if (actions) {
    actions.setGlobalState(state);
  }
}

/**
 * 获取当前全局状态
 */
export function getGlobalState() {
  return actions ? actions.getGlobalState() : initialState;
}
// AIGC END

