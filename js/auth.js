import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'
import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js'

// 引入 config.js (注意變數名稱大小寫需與 config.js 完全一致)
import { firebaseConfig, ALLOWED_EMAILS } from './config.js'

// 初始化 Firebase
const app = initializeApp(firebaseConfig)

// 匯出 auth 實體與相關模組供外部使用
export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getFirestore(app)

// 匯出常用方法，方便其他檔案調用
export { doc, getDoc, setDoc, updateDoc }
export { signInWithPopup, signOut, onAuthStateChanged }

/**
 * 封裝好的驗證監聽器 (如果在 index.html 裡已經有寫在 onMounted，可以選擇不呼叫這支)
 */
export function initAuthListener(onLoginSuccess, onLoginFail, onLoading) {
  if (onLoading) onLoading(true)

  onAuthStateChanged(auth, (user) => {
    if (onLoading) onLoading(false)

    if (user) {
      if (ALLOWED_EMAILS.includes(user.email)) {
        onLoginSuccess(user)
      } else {
        signOut(auth)
        onLoginFail('抱歉，此帳號沒有存取權限')
      }
    } else {
      onLoginFail(null)
    }
  })
}
